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
    }, window.acequire.modules = {}, window.acequire.tlns = {}, window.define = function (id, deps, factory) {
      if (2 == arguments.length ? (factory = deps, "string" != typeof id && (deps = id, id = window.acequire.id)) : 1 == arguments.length && (factory = id, deps = [], id = window.acequire.id), "function" != typeof factory) return window.acequire.modules[id] = {
        exports: factory,
        initialized: !0
      }, void 0;
      deps.length || (deps = ["require", "exports", "module"]);
      var req = function (childId) {
        return window.acequire(id, childId);
      };
      window.acequire.modules[id] = {
        exports: {},
        factory: function () {
          var module = this,
            returnExports = factory.apply(this, deps.map(function (dep) {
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
        Sender = function () {};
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

  var comparePoints = function (p1, p2) {
      return p1.row - p2.row || p1.column - p2.column;
    },
    Range = function (startRow, startColumn, endRow, endColumn) {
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
      "object" == typeof row ? (this.start.column = row.column, this.start.row = row.row) : (this.start.row = row, this.start.column = column);
    }, this.setEnd = function (row, column) {
      "object" == typeof row ? (this.end.column = row.column, this.end.row = row.row) : (this.end.row = row, this.end.column = column);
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
    stopPropagation = function () {
      this.propagationStopped = !0;
    },
    preventDefault = function () {
      this.defaultPrevented = !0;
    };
  EventEmitter._emit = EventEmitter._dispatchEvent = function (eventName, e) {
    this._eventRegistry || (this._eventRegistry = {}), this._defaultHandlers || (this._defaultHandlers = {});
    var listeners = this._eventRegistry[eventName] || [],
      defaultHandler = this._defaultHandlers[eventName];
    if (listeners.length || defaultHandler) {
      "object" == typeof e && e || (e = {}), e.type || (e.type = eventName), e.stopPropagation || (e.stopPropagation = stopPropagation), e.preventDefault || (e.preventDefault = preventDefault), listeners = listeners.slice();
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
    Document = function (textOrLines) {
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
    for (var copy = [], i = 0, l = array.length; l > i; i++) copy[i] = array[i] && "object" == typeof array[i] ? this.copyObject(array[i]) : array[i];
    return copy;
  }, exports.deepCopy = function deepCopy(obj) {
    if ("object" != typeof obj || !obj) return obj;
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
      callback = function () {
        timer = null, fcn();
      },
      deferred = function (timeout) {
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
      callback = function () {
        timer = null, fcn();
      },
      _self = function (timeout) {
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
    error = function (m) {
      throw {
        name: "SyntaxError",
        message: m,
        at: at,
        text: text
      };
    },
    reset = function (newAt) {
      ch = text.charAt(newAt);
      at = newAt + 1;
    },
    next = function (c) {
      return c && c !== ch && error("Expected '" + c + "' instead of '" + ch + "'"), ch = text.charAt(at), at += 1, ch;
    },
    nextUpTo = function (upTo, errorMessage) {
      let currentAt = at,
        i = text.indexOf(upTo, currentAt);
      if (i < 0) {
        error(errorMessage || 'Expected \'' + upTo + '\'');
      }
      reset(i + upTo.length);
      return text.substring(currentAt, i);
    },
    peek = function (c) {
      return text.substr(at, c.length) === c; // nocommit - double check
    },
    number = function () {
      var number,
        string = "";
      for ("-" === ch && (string = "-", next("-")); ch >= "0" && "9" >= ch;) string += ch, next();
      if ("." === ch) for (string += "."; next() && ch >= "0" && "9" >= ch;) string += ch;
      if ("e" === ch || "E" === ch) for (string += ch, next(), ("-" === ch || "+" === ch) && (string += ch, next()); ch >= "0" && "9" >= ch;) string += ch, next();
      return number = +string, isNaN(number) ? (error("Bad number"), void 0) : number;
    },
    string = function () {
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
    white = function () {
      for (; ch && " " >= ch;) next();
    },
    word = function () {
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
    array = function () {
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
    object = function () {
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
  return value = function () {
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
      if (value && "object" == typeof value) for (k in value) Object.hasOwnProperty.call(value, k) && (v = walk(value, k), void 0 !== v ? value[k] = v : delete value[k]);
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
      bound = function () {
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
      if ("object" != typeof object && "function" != typeof object || null === object) throw new TypeError(ERR_NON_OBJECT + object);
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
        if ("object" != typeof prototype) throw new TypeError("typeof prototype[" + typeof prototype + "] != 'object'");
        var Type = function () {};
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
      if ("object" != typeof object && "function" != typeof object || null === object) throw new TypeError(ERR_NON_OBJECT_TARGET + object);
      if ("object" != typeof descriptor && "function" != typeof descriptor || null === descriptor) throw new TypeError(ERR_NON_OBJECT_DESCRIPTOR + descriptor);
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
      if ("object" != typeof object && "function" != typeof object || null === object) throw new TypeError("Object.keys called on a non-object");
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
  var ws = "	\n\f\r   ᠎             　\u2028\u2029﻿";
  if (!String.prototype.trim || ws.trim()) {
    ws = "[" + ws + "]";
    var trimBeginRegexp = RegExp("^" + ws + ws + "*"),
      trimEndRegexp = RegExp(ws + ws + "*$");
    String.prototype.trim = function () {
      return (this + "").replace(trimBeginRegexp, "").replace(trimEndRegexp, "");
    };
  }
  var toObject = function (o) {
    if (null == o) throw new TypeError("can't convert " + o + " to object");
    return Object(o);
  };
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJ3aW5kb3ciLCJyZXNvbHZlTW9kdWxlSWQiLCJpZCIsInBhdGhzIiwidGVzdFBhdGgiLCJ0YWlsIiwiYWxpYXMiLCJsb2NhdGlvbiIsInJlcGxhY2UiLCJtYWluIiwibmFtZSIsImkiLCJsYXN0SW5kZXhPZiIsInN1YnN0ciIsInNsaWNlIiwiZG9jdW1lbnQiLCJhY2VxdWlyZSIsImRlZmluZSIsImNvbnNvbGUiLCJtc2dzIiwiQXJyYXkiLCJwcm90b3R5cGUiLCJjYWxsIiwiYXJndW1lbnRzIiwicG9zdE1lc3NhZ2UiLCJ0eXBlIiwiZGF0YSIsImVycm9yIiwid2FybiIsImxvZyIsInRyYWNlIiwiYWNlIiwib25lcnJvciIsIm1lc3NhZ2UiLCJmaWxlIiwibGluZSIsImNvbCIsImVyciIsInN0YWNrIiwibm9ybWFsaXplTW9kdWxlIiwicGFyZW50SWQiLCJtb2R1bGVOYW1lIiwiaW5kZXhPZiIsImNodW5rcyIsInNwbGl0IiwiY2hhckF0IiwiYmFzZSIsImpvaW4iLCJwcmV2aW91cyIsIkVycm9yIiwibW9kdWxlIiwibW9kdWxlcyIsImluaXRpYWxpemVkIiwiZXhwb3J0cyIsImZhY3RvcnkiLCJ0bG5zIiwicGF0aCIsImltcG9ydFNjcmlwdHMiLCJkZXBzIiwibGVuZ3RoIiwicmVxIiwiY2hpbGRJZCIsInJldHVybkV4cG9ydHMiLCJhcHBseSIsIm1hcCIsImRlcCIsImFtZCIsImluaXRCYXNlVXJscyIsInRvcExldmVsTmFtZXNwYWNlcyIsImluaXRTZW5kZXIiLCJFdmVudEVtaXR0ZXIiLCJvb3AiLCJTZW5kZXIiLCJpbXBsZW1lbnQiLCJjYWxsYmFjayIsImNhbGxiYWNrSWQiLCJlbWl0Iiwic2VuZGVyIiwib25tZXNzYWdlIiwiZSIsIm1zZyIsImV2ZW50IiwiX3NpZ25hbCIsImNvbW1hbmQiLCJhcmdzIiwiaW5pdCIsImNsYXp6IiwiY2xhc3NuYW1lIiwiaW5oZXJpdHMiLCJjdG9yIiwic3VwZXJDdG9yIiwic3VwZXJfIiwiT2JqZWN0IiwiY3JlYXRlIiwiY29uc3RydWN0b3IiLCJ2YWx1ZSIsImVudW1lcmFibGUiLCJ3cml0YWJsZSIsImNvbmZpZ3VyYWJsZSIsIm1peGluIiwib2JqIiwia2V5IiwicHJvdG8iLCJjb21wYXJlUG9pbnRzIiwicDEiLCJwMiIsInJvdyIsImNvbHVtbiIsIlJhbmdlIiwic3RhcnRSb3ciLCJzdGFydENvbHVtbiIsImVuZFJvdyIsImVuZENvbHVtbiIsInN0YXJ0IiwiZW5kIiwiaXNFcXVhbCIsInJhbmdlIiwidG9TdHJpbmciLCJjb250YWlucyIsImNvbXBhcmUiLCJjb21wYXJlUmFuZ2UiLCJjbXAiLCJjb21wYXJlUG9pbnQiLCJwIiwiY29udGFpbnNSYW5nZSIsImludGVyc2VjdHMiLCJpc0VuZCIsImlzU3RhcnQiLCJzZXRTdGFydCIsInNldEVuZCIsImluc2lkZSIsImluc2lkZVN0YXJ0IiwiaW5zaWRlRW5kIiwiaXNNdWx0aUxpbmUiLCJjb21wYXJlU3RhcnQiLCJjb21wYXJlRW5kIiwiY29tcGFyZUluc2lkZSIsImNsaXBSb3dzIiwiZmlyc3RSb3ciLCJsYXN0Um93IiwiZnJvbVBvaW50cyIsImV4dGVuZCIsImlzRW1wdHkiLCJjbG9uZSIsImNvbGxhcHNlUm93cyIsIk1hdGgiLCJtYXgiLCJ0b1NjcmVlblJhbmdlIiwic2Vzc2lvbiIsInNjcmVlblBvc1N0YXJ0IiwiZG9jdW1lbnRUb1NjcmVlblBvc2l0aW9uIiwic2NyZWVuUG9zRW5kIiwibW92ZUJ5IiwiYXBwbHlEZWx0YSIsImRvY0xpbmVzIiwiZGVsdGEiLCJhY3Rpb24iLCJsaW5lcyIsInN1YnN0cmluZyIsImNvbmNhdCIsInNwbGljZSIsInN0b3BQcm9wYWdhdGlvbiIsInByb3BhZ2F0aW9uU3RvcHBlZCIsInByZXZlbnREZWZhdWx0IiwiZGVmYXVsdFByZXZlbnRlZCIsIl9lbWl0IiwiX2Rpc3BhdGNoRXZlbnQiLCJldmVudE5hbWUiLCJfZXZlbnRSZWdpc3RyeSIsIl9kZWZhdWx0SGFuZGxlcnMiLCJsaXN0ZW5lcnMiLCJkZWZhdWx0SGFuZGxlciIsIm9uY2UiLCJfc2VsZiIsImFkZEV2ZW50TGlzdGVuZXIiLCJuZXdDYWxsYmFjayIsInJlbW92ZUV2ZW50TGlzdGVuZXIiLCJzZXREZWZhdWx0SGFuZGxlciIsImhhbmRsZXJzIiwiX2Rpc2FibGVkXyIsIm9sZCIsImRpc2FibGVkIiwicHVzaCIsInJlbW92ZURlZmF1bHRIYW5kbGVyIiwicG9wIiwib24iLCJjYXB0dXJpbmciLCJvZmYiLCJyZW1vdmVMaXN0ZW5lciIsImluZGV4IiwicmVtb3ZlQWxsTGlzdGVuZXJzIiwiQW5jaG9yIiwiZG9jIiwiJG9uQ2hhbmdlIiwib25DaGFuZ2UiLCJiaW5kIiwiYXR0YWNoIiwic2V0UG9zaXRpb24iLCIkcG9pbnRzSW5PcmRlciIsInBvaW50MSIsInBvaW50MiIsImVxdWFsUG9pbnRzSW5PcmRlciIsImJDb2xJc0FmdGVyIiwiJGdldFRyYW5zZm9ybWVkUG9pbnQiLCJwb2ludCIsIm1vdmVJZkVxdWFsIiwiZGVsdGFJc0luc2VydCIsImRlbHRhUm93U2hpZnQiLCJkZWx0YUNvbFNoaWZ0IiwiZGVsdGFTdGFydCIsImRlbHRhRW5kIiwiZ2V0UG9zaXRpb24iLCIkY2xpcFBvc2l0aW9uVG9Eb2N1bWVudCIsImdldERvY3VtZW50IiwiJGluc2VydFJpZ2h0Iiwibm9DbGlwIiwicG9zIiwiZGV0YWNoIiwiZ2V0TGVuZ3RoIiwiZ2V0TGluZSIsIm1pbiIsIkRvY3VtZW50IiwidGV4dE9yTGluZXMiLCIkbGluZXMiLCJpc0FycmF5IiwiaW5zZXJ0TWVyZ2VkTGluZXMiLCJpbnNlcnQiLCJzZXRWYWx1ZSIsInRleHQiLCJsZW4iLCJyZW1vdmUiLCJnZXRWYWx1ZSIsImdldEFsbExpbmVzIiwiZ2V0TmV3TGluZUNoYXJhY3RlciIsImNyZWF0ZUFuY2hvciIsIiRzcGxpdCIsIiRkZXRlY3ROZXdMaW5lIiwibWF0Y2giLCIkYXV0b05ld0xpbmUiLCIkbmV3TGluZU1vZGUiLCJzZXROZXdMaW5lTW9kZSIsIm5ld0xpbmVNb2RlIiwiZ2V0TmV3TGluZU1vZGUiLCJpc05ld0xpbmUiLCJnZXRMaW5lcyIsImdldFRleHRSYW5nZSIsImdldExpbmVzRm9yUmFuZ2UiLCJsIiwiaW5zZXJ0TGluZXMiLCJpbnNlcnRGdWxsTGluZXMiLCJyZW1vdmVMaW5lcyIsInJlbW92ZUZ1bGxMaW5lcyIsImluc2VydE5ld0xpbmUiLCJwb3NpdGlvbiIsImluc2VydEluTGluZSIsImNsaXBwZWRQb3MiLCJjbG9uZVBvcyIsIiRjbGlwUG9zaXRpb24iLCJyZW1vdmVJbkxpbmUiLCJkZWxldGVGaXJzdE5ld0xpbmUiLCJkZWxldGVMYXN0TmV3TGluZSIsInN0YXJ0Q29sIiwiZW5kQ29sIiwiZGVsZXRlZExpbmVzIiwicmVtb3ZlTmV3TGluZSIsImFwcGx5RGVsdGFzIiwiZGVsdGFzIiwicmV2ZXJ0RGVsdGFzIiwicmV2ZXJ0RGVsdGEiLCJkb05vdFZhbGlkYXRlIiwiaXNJbnNlcnQiLCIkc3BsaXRBbmRhcHBseUxhcmdlRGVsdGEiLCJNQVgiLCJmcm9tIiwidG8iLCJjaHVuayIsImluZGV4VG9Qb3NpdGlvbiIsIm5ld2xpbmVMZW5ndGgiLCJwb3NpdGlvblRvSW5kZXgiLCJsYXN0IiwiYSIsInN0cmluZ1JldmVyc2UiLCJzdHJpbmciLCJyZXZlcnNlIiwic3RyaW5nUmVwZWF0IiwiY291bnQiLCJyZXN1bHQiLCJ0cmltQmVnaW5SZWdleHAiLCJ0cmltRW5kUmVnZXhwIiwic3RyaW5nVHJpbUxlZnQiLCJzdHJpbmdUcmltUmlnaHQiLCJjb3B5T2JqZWN0IiwiY29weSIsImNvcHlBcnJheSIsImFycmF5IiwiZGVlcENvcHkiLCJhcnJheVRvTWFwIiwiYXJyIiwiY3JlYXRlTWFwIiwicHJvcHMiLCJhcnJheVJlbW92ZSIsImVzY2FwZVJlZ0V4cCIsInN0ciIsImVzY2FwZUhUTUwiLCJnZXRNYXRjaE9mZnNldHMiLCJyZWdFeHAiLCJtYXRjaGVzIiwib2Zmc2V0IiwiZGVmZXJyZWRDYWxsIiwiZmNuIiwidGltZXIiLCJkZWZlcnJlZCIsInRpbWVvdXQiLCJjYW5jZWwiLCJzZXRUaW1lb3V0Iiwic2NoZWR1bGUiLCJjbGVhclRpbWVvdXQiLCJpc1BlbmRpbmciLCJkZWxheWVkQ2FsbCIsImRlZmF1bHRUaW1lb3V0IiwiZGVsYXkiLCJsYW5nIiwiTWlycm9yIiwiZGVmZXJyZWRVcGRhdGUiLCJvblVwZGF0ZSIsImQiLCIkdGltZW91dCIsImF0IiwiY2giLCJlc2NhcGVlIiwiYiIsImYiLCJuIiwiciIsInQiLCJtIiwicmVzZXQiLCJuZXdBdCIsIm5leHQiLCJjIiwibmV4dFVwVG8iLCJ1cFRvIiwiZXJyb3JNZXNzYWdlIiwiY3VycmVudEF0IiwicGVlayIsIm51bWJlciIsImlzTmFOIiwiaGV4IiwidWZmZmYiLCJwYXJzZUludCIsImlzRmluaXRlIiwiU3RyaW5nIiwiZnJvbUNoYXJDb2RlIiwid2hpdGUiLCJ3b3JkIiwib2JqZWN0IiwiaGFzT3duUHJvcGVydHkiLCJzb3VyY2UiLCJyZXZpdmVyIiwid2FsayIsImhvbGRlciIsImsiLCJ2IiwicGFyc2UiLCJKc29uV29ya2VyIiwiZXJyb3JzIiwiRW1wdHkiLCJkb2VzRGVmaW5lUHJvcGVydHlXb3JrIiwiZGVmaW5lUHJvcGVydHkiLCJleGNlcHRpb24iLCJ0b0ludGVnZXIiLCJmbG9vciIsImFicyIsIkZ1bmN0aW9uIiwidGhhdCIsInRhcmdldCIsIlR5cGVFcnJvciIsImJvdW5kIiwiZGVmaW5lR2V0dGVyIiwiZGVmaW5lU2V0dGVyIiwibG9va3VwR2V0dGVyIiwibG9va3VwU2V0dGVyIiwic3VwcG9ydHNBY2Nlc3NvcnMiLCJwcm90b3R5cGVPZkFycmF5IiwicHJvdG90eXBlT2ZPYmplY3QiLCJfdG9TdHJpbmciLCJvd25zIiwiX19kZWZpbmVHZXR0ZXJfXyIsIl9fZGVmaW5lU2V0dGVyX18iLCJfX2xvb2t1cEdldHRlcl9fIiwiX19sb29rdXBTZXR0ZXJfXyIsIm1ha2VBcnJheSIsImxlbmd0aEJlZm9yZSIsImFycmF5X3NwbGljZSIsImRlbGV0ZUNvdW50IiwicmVtb3ZlQ291bnQiLCJyZW1vdmVkIiwiYWRkIiwidGFpbE9sZFBvcyIsInRhaWxOZXdQb3MiLCJ0YWlsQ291bnQiLCJsZW5ndGhBZnRlclJlbW92ZSIsImJveGVkU3RyaW5nIiwic3BsaXRTdHJpbmciLCJmb3JFYWNoIiwiZnVuIiwidG9PYmplY3QiLCJzZWxmIiwidGhpc3AiLCJmaWx0ZXIiLCJldmVyeSIsInNvbWUiLCJyZWR1Y2UiLCJyZWR1Y2VSaWdodCIsInNvdWdodCIsImdldFByb3RvdHlwZU9mIiwiX19wcm90b19fIiwiZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yIiwiRVJSX05PTl9PQkpFQ1QiLCJwcm9wZXJ0eSIsImRlc2NyaXB0b3IiLCJnZXR0ZXIiLCJzZXR0ZXIiLCJnZXQiLCJzZXQiLCJnZXRPd25Qcm9wZXJ0eU5hbWVzIiwia2V5cyIsImNyZWF0ZUVtcHR5IiwiZW1wdHkiLCJwcm9wZXJ0eUlzRW51bWVyYWJsZSIsImlzUHJvdG90eXBlT2YiLCJ0b0xvY2FsZVN0cmluZyIsInZhbHVlT2YiLCJwcm9wZXJ0aWVzIiwiVHlwZSIsImRlZmluZVByb3BlcnRpZXMiLCJkZWZpbmVQcm9wZXJ0eVdvcmtzT25PYmplY3QiLCJkZWZpbmVQcm9wZXJ0eVdvcmtzT25Eb20iLCJjcmVhdGVFbGVtZW50IiwiZGVmaW5lUHJvcGVydHlGYWxsYmFjayIsIkVSUl9OT05fT0JKRUNUX0RFU0NSSVBUT1IiLCJFUlJfTk9OX09CSkVDVF9UQVJHRVQiLCJFUlJfQUNDRVNTT1JTX05PVF9TVVBQT1JURUQiLCJzZWFsIiwiZnJlZXplIiwiZnJlZXplT2JqZWN0IiwicHJldmVudEV4dGVuc2lvbnMiLCJpc1NlYWxlZCIsImlzRnJvemVuIiwiaXNFeHRlbnNpYmxlIiwicmV0dXJuVmFsdWUiLCJoYXNEb250RW51bUJ1ZyIsImRvbnRFbnVtcyIsImRvbnRFbnVtc0xlbmd0aCIsImlpIiwiZG9udEVudW0iLCJEYXRlIiwibm93IiwiZ2V0VGltZSIsIndzIiwidHJpbSIsIlJlZ0V4cCIsIm8iXSwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvYWNlL21vZGVzL3hfanNvbi93b3JrZXIveF9qc29uLmFjZS53b3JrZXIuanMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG4vKiBAbm90aWNlXG4gKlxuICogVGhpcyBwcm9kdWN0IGluY2x1ZGVzIGNvZGUgdGhhdCBpcyBiYXNlZCBvbiBBY2UgZWRpdG9yLCB3aGljaCB3YXMgYXZhaWxhYmxlXG4gKiB1bmRlciBhIFwiQlNEXCIgbGljZW5zZS5cbiAqXG4gKiBEaXN0cmlidXRlZCB1bmRlciB0aGUgQlNEIGxpY2Vuc2U6XG4gKlxuICogQ29weXJpZ2h0IChjKSAyMDEwLCBBamF4Lm9yZyBCLlYuXG4gKiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuICpcbiAqIFJlZGlzdHJpYnV0aW9uIGFuZCB1c2UgaW4gc291cmNlIGFuZCBiaW5hcnkgZm9ybXMsIHdpdGggb3Igd2l0aG91dFxuICogbW9kaWZpY2F0aW9uLCBhcmUgcGVybWl0dGVkIHByb3ZpZGVkIHRoYXQgdGhlIGZvbGxvd2luZyBjb25kaXRpb25zIGFyZSBtZXQ6XG4gKiAgICAgKiBSZWRpc3RyaWJ1dGlvbnMgb2Ygc291cmNlIGNvZGUgbXVzdCByZXRhaW4gdGhlIGFib3ZlIGNvcHlyaWdodFxuICogICAgICAgbm90aWNlLCB0aGlzIGxpc3Qgb2YgY29uZGl0aW9ucyBhbmQgdGhlIGZvbGxvd2luZyBkaXNjbGFpbWVyLlxuICogICAgICogUmVkaXN0cmlidXRpb25zIGluIGJpbmFyeSBmb3JtIG11c3QgcmVwcm9kdWNlIHRoZSBhYm92ZSBjb3B5cmlnaHRcbiAqICAgICAgIG5vdGljZSwgdGhpcyBsaXN0IG9mIGNvbmRpdGlvbnMgYW5kIHRoZSBmb2xsb3dpbmcgZGlzY2xhaW1lciBpbiB0aGVcbiAqICAgICAgIGRvY3VtZW50YXRpb24gYW5kL29yIG90aGVyIG1hdGVyaWFscyBwcm92aWRlZCB3aXRoIHRoZSBkaXN0cmlidXRpb24uXG4gKiAgICAgKiBOZWl0aGVyIHRoZSBuYW1lIG9mIEFqYXgub3JnIEIuVi4gbm9yIHRoZVxuICogICAgICAgbmFtZXMgb2YgaXRzIGNvbnRyaWJ1dG9ycyBtYXkgYmUgdXNlZCB0byBlbmRvcnNlIG9yIHByb21vdGUgcHJvZHVjdHNcbiAqICAgICAgIGRlcml2ZWQgZnJvbSB0aGlzIHNvZnR3YXJlIHdpdGhvdXQgc3BlY2lmaWMgcHJpb3Igd3JpdHRlbiBwZXJtaXNzaW9uLlxuICpcbiAqIFRISVMgU09GVFdBUkUgSVMgUFJPVklERUQgQlkgVEhFIENPUFlSSUdIVCBIT0xERVJTIEFORCBDT05UUklCVVRPUlMgXCJBUyBJU1wiIEFORFxuICogQU5ZIEVYUFJFU1MgT1IgSU1QTElFRCBXQVJSQU5USUVTLCBJTkNMVURJTkcsIEJVVCBOT1QgTElNSVRFRCBUTywgVEhFIElNUExJRURcbiAqIFdBUlJBTlRJRVMgT0YgTUVSQ0hBTlRBQklMSVRZIEFORCBGSVRORVNTIEZPUiBBIFBBUlRJQ1VMQVIgUFVSUE9TRSBBUkVcbiAqIERJU0NMQUlNRUQuIElOIE5PIEVWRU5UIFNIQUxMIEFKQVguT1JHIEIuVi4gQkUgTElBQkxFIEZPUiBBTllcbiAqIERJUkVDVCwgSU5ESVJFQ1QsIElOQ0lERU5UQUwsIFNQRUNJQUwsIEVYRU1QTEFSWSwgT1IgQ09OU0VRVUVOVElBTCBEQU1BR0VTXG4gKiAoSU5DTFVESU5HLCBCVVQgTk9UIExJTUlURUQgVE8sIFBST0NVUkVNRU5UIE9GIFNVQlNUSVRVVEUgR09PRFMgT1IgU0VSVklDRVM7XG4gKiBMT1NTIE9GIFVTRSwgREFUQSwgT1IgUFJPRklUUzsgT1IgQlVTSU5FU1MgSU5URVJSVVBUSU9OKSBIT1dFVkVSIENBVVNFRCBBTkRcbiAqIE9OIEFOWSBUSEVPUlkgT0YgTElBQklMSVRZLCBXSEVUSEVSIElOIENPTlRSQUNULCBTVFJJQ1QgTElBQklMSVRZLCBPUiBUT1JUXG4gKiAoSU5DTFVESU5HIE5FR0xJR0VOQ0UgT1IgT1RIRVJXSVNFKSBBUklTSU5HIElOIEFOWSBXQVkgT1VUIE9GIFRIRSBVU0UgT0YgVEhJU1xuICogU09GVFdBUkUsIEVWRU4gSUYgQURWSVNFRCBPRiBUSEUgUE9TU0lCSUxJVFkgT0YgU1VDSCBEQU1BR0UuXG4gKi9cblxuLyogZXNsaW50LWRpc2FibGUgKi9cbi8qXG4gIFRoaXMgZmlsZSBpcyBsb2FkZWQgdXAgYXMgYSBibG9iIGJ5IEJyYWNlIHRvIGhhbmQgdG8gQWNlIHRvIGxvYWQgYXMgSnNvbnBcbiAgKGhlbmNlIHRoZSByZWRlZmluaW5nIG9mIGV2ZXJ5dGhpbmcpLiAgSXQgaXMgYmFzZWQgb24gdGhlIGpzb25cbiAgbW9kZSBmcm9tIHRoZSBicmFjZSBkaXN0cm8uXG5cbiAgSXQgaXMgdmVyeSBsaWtlbHkgdGhhdCB0aGlzIGZpbGUgd2lsbCBiZSByZW1vdmVkIGluIGZ1dHVyZSBidXQgZm9yIG5vdyBpdCBlbmFibGVzXG4gIGV4dGVuZGVkIEpTT04gcGFyc2luZywgbGlrZSBlLmcuIFwiXCJcInt9XCJcIlwiICh0cmlwbGUgcXVvdGVzKVxuKi9cblwibm8gdXNlIHN0cmljdFwiO1xuISBmdW5jdGlvbih3aW5kb3cpIHtcbiAgZnVuY3Rpb24gcmVzb2x2ZU1vZHVsZUlkKGlkLCBwYXRocykge1xuICAgIGZvciAodmFyIHRlc3RQYXRoID0gaWQsIHRhaWwgPSBcIlwiOyB0ZXN0UGF0aDspIHtcbiAgICAgIHZhciBhbGlhcyA9IHBhdGhzW3Rlc3RQYXRoXTtcbiAgICAgIGlmIChcInN0cmluZ1wiID09IHR5cGVvZiBhbGlhcykgcmV0dXJuIGFsaWFzICsgdGFpbDtcbiAgICAgIGlmIChhbGlhcykgcmV0dXJuIGFsaWFzLmxvY2F0aW9uLnJlcGxhY2UoL1xcLyokLywgXCIvXCIpICsgKHRhaWwgfHwgYWxpYXMubWFpbiB8fCBhbGlhcy5uYW1lKTtcbiAgICAgIGlmIChhbGlhcyA9PT0gITEpIHJldHVybiBcIlwiO1xuICAgICAgdmFyIGkgPSB0ZXN0UGF0aC5sYXN0SW5kZXhPZihcIi9cIik7XG4gICAgICBpZiAoLTEgPT09IGkpIGJyZWFrO1xuICAgICAgdGFpbCA9IHRlc3RQYXRoLnN1YnN0cihpKSArIHRhaWwsIHRlc3RQYXRoID0gdGVzdFBhdGguc2xpY2UoMCwgaSlcbiAgICB9XG4gICAgcmV0dXJuIGlkXG4gIH1cbiAgaWYgKCEodm9pZCAwICE9PSB3aW5kb3cud2luZG93ICYmIHdpbmRvdy5kb2N1bWVudCB8fCB3aW5kb3cuYWNlcXVpcmUgJiYgd2luZG93LmRlZmluZSkpIHtcbiAgICB3aW5kb3cuY29uc29sZSB8fCAod2luZG93LmNvbnNvbGUgPSBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBtc2dzID0gQXJyYXkucHJvdG90eXBlLnNsaWNlLmNhbGwoYXJndW1lbnRzLCAwKTtcbiAgICAgIHBvc3RNZXNzYWdlKHtcbiAgICAgICAgdHlwZTogXCJsb2dcIixcbiAgICAgICAgZGF0YTogbXNnc1xuICAgICAgfSlcbiAgICB9LCB3aW5kb3cuY29uc29sZS5lcnJvciA9IHdpbmRvdy5jb25zb2xlLndhcm4gPSB3aW5kb3cuY29uc29sZS5sb2cgPSB3aW5kb3cuY29uc29sZS50cmFjZSA9IHdpbmRvdy5jb25zb2xlKSwgd2luZG93LndpbmRvdyA9IHdpbmRvdywgd2luZG93LmFjZSA9IHdpbmRvdywgd2luZG93Lm9uZXJyb3IgPSBmdW5jdGlvbihtZXNzYWdlLCBmaWxlLCBsaW5lLCBjb2wsIGVycikge1xuICAgICAgcG9zdE1lc3NhZ2Uoe1xuICAgICAgICB0eXBlOiBcImVycm9yXCIsXG4gICAgICAgIGRhdGE6IHtcbiAgICAgICAgICBtZXNzYWdlOiBtZXNzYWdlLFxuICAgICAgICAgIGRhdGE6IGVyci5kYXRhLFxuICAgICAgICAgIGZpbGU6IGZpbGUsXG4gICAgICAgICAgbGluZTogbGluZSxcbiAgICAgICAgICBjb2w6IGNvbCxcbiAgICAgICAgICBzdGFjazogZXJyLnN0YWNrXG4gICAgICAgIH1cbiAgICAgIH0pXG4gICAgfSwgd2luZG93Lm5vcm1hbGl6ZU1vZHVsZSA9IGZ1bmN0aW9uKHBhcmVudElkLCBtb2R1bGVOYW1lKSB7XG4gICAgICBpZiAoLTEgIT09IG1vZHVsZU5hbWUuaW5kZXhPZihcIiFcIikpIHtcbiAgICAgICAgdmFyIGNodW5rcyA9IG1vZHVsZU5hbWUuc3BsaXQoXCIhXCIpO1xuICAgICAgICByZXR1cm4gd2luZG93Lm5vcm1hbGl6ZU1vZHVsZShwYXJlbnRJZCwgY2h1bmtzWzBdKSArIFwiIVwiICsgd2luZG93Lm5vcm1hbGl6ZU1vZHVsZShwYXJlbnRJZCwgY2h1bmtzWzFdKVxuICAgICAgfVxuICAgICAgaWYgKFwiLlwiID09IG1vZHVsZU5hbWUuY2hhckF0KDApKSB7XG4gICAgICAgIHZhciBiYXNlID0gcGFyZW50SWQuc3BsaXQoXCIvXCIpLnNsaWNlKDAsIC0xKS5qb2luKFwiL1wiKTtcbiAgICAgICAgZm9yIChtb2R1bGVOYW1lID0gKGJhc2UgPyBiYXNlICsgXCIvXCIgOiBcIlwiKSArIG1vZHVsZU5hbWU7IC0gMSAhPT0gbW9kdWxlTmFtZS5pbmRleE9mKFwiLlwiKSAmJiBwcmV2aW91cyAhPSBtb2R1bGVOYW1lOykge1xuICAgICAgICAgIHZhciBwcmV2aW91cyA9IG1vZHVsZU5hbWU7XG4gICAgICAgICAgbW9kdWxlTmFtZSA9IG1vZHVsZU5hbWUucmVwbGFjZSgvXlxcLlxcLy8sIFwiXCIpLnJlcGxhY2UoL1xcL1xcLlxcLy8sIFwiL1wiKS5yZXBsYWNlKC9bXlxcL10rXFwvXFwuXFwuXFwvLywgXCJcIilcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgcmV0dXJuIG1vZHVsZU5hbWVcbiAgICB9LCB3aW5kb3cuYWNlcXVpcmUgPSBmdW5jdGlvbiBhY2VxdWlyZShwYXJlbnRJZCwgaWQpIHtcbiAgICAgIGlmIChpZCB8fCAoaWQgPSBwYXJlbnRJZCwgcGFyZW50SWQgPSBudWxsKSwgIWlkLmNoYXJBdCkgdGhyb3cgRXJyb3IoXCJ3b3JrZXIuanMgYWNlcXVpcmUoKSBhY2NlcHRzIG9ubHkgKHBhcmVudElkLCBpZCkgYXMgYXJndW1lbnRzXCIpO1xuICAgICAgaWQgPSB3aW5kb3cubm9ybWFsaXplTW9kdWxlKHBhcmVudElkLCBpZCk7XG4gICAgICB2YXIgbW9kdWxlID0gd2luZG93LmFjZXF1aXJlLm1vZHVsZXNbaWRdO1xuICAgICAgaWYgKG1vZHVsZSkgcmV0dXJuIG1vZHVsZS5pbml0aWFsaXplZCB8fCAobW9kdWxlLmluaXRpYWxpemVkID0gITAsIG1vZHVsZS5leHBvcnRzID0gbW9kdWxlLmZhY3RvcnkoKS5leHBvcnRzKSwgbW9kdWxlLmV4cG9ydHM7XG4gICAgICBpZiAoIXdpbmRvdy5hY2VxdWlyZS50bG5zKSByZXR1cm4gY29uc29sZS5sb2coXCJ1bmFibGUgdG8gbG9hZCBcIiArIGlkKTtcbiAgICAgIHZhciBwYXRoID0gcmVzb2x2ZU1vZHVsZUlkKGlkLCB3aW5kb3cuYWNlcXVpcmUudGxucyk7XG4gICAgICByZXR1cm4gXCIuanNcIiAhPSBwYXRoLnNsaWNlKC0zKSAmJiAocGF0aCArPSBcIi5qc1wiKSwgd2luZG93LmFjZXF1aXJlLmlkID0gaWQsIHdpbmRvdy5hY2VxdWlyZS5tb2R1bGVzW2lkXSA9IHt9LCBpbXBvcnRTY3JpcHRzKHBhdGgpLCB3aW5kb3cuYWNlcXVpcmUocGFyZW50SWQsIGlkKVxuICAgIH0sIHdpbmRvdy5hY2VxdWlyZS5tb2R1bGVzID0ge30sIHdpbmRvdy5hY2VxdWlyZS50bG5zID0ge30sIHdpbmRvdy5kZWZpbmUgPSBmdW5jdGlvbihpZCwgZGVwcywgZmFjdG9yeSkge1xuICAgICAgaWYgKDIgPT0gYXJndW1lbnRzLmxlbmd0aCA/IChmYWN0b3J5ID0gZGVwcywgXCJzdHJpbmdcIiAhPSB0eXBlb2YgaWQgJiYgKGRlcHMgPSBpZCwgaWQgPSB3aW5kb3cuYWNlcXVpcmUuaWQpKSA6IDEgPT0gYXJndW1lbnRzLmxlbmd0aCAmJiAoZmFjdG9yeSA9IGlkLCBkZXBzID0gW10sIGlkID0gd2luZG93LmFjZXF1aXJlLmlkKSwgXCJmdW5jdGlvblwiICE9IHR5cGVvZiBmYWN0b3J5KSByZXR1cm4gd2luZG93LmFjZXF1aXJlLm1vZHVsZXNbaWRdID0ge1xuICAgICAgICBleHBvcnRzOiBmYWN0b3J5LFxuICAgICAgICBpbml0aWFsaXplZDogITBcbiAgICAgIH0sIHZvaWQgMDtcbiAgICAgIGRlcHMubGVuZ3RoIHx8IChkZXBzID0gW1wicmVxdWlyZVwiLCBcImV4cG9ydHNcIiwgXCJtb2R1bGVcIl0pO1xuICAgICAgdmFyIHJlcSA9IGZ1bmN0aW9uKGNoaWxkSWQpIHtcbiAgICAgICAgcmV0dXJuIHdpbmRvdy5hY2VxdWlyZShpZCwgY2hpbGRJZClcbiAgICAgIH07XG4gICAgICB3aW5kb3cuYWNlcXVpcmUubW9kdWxlc1tpZF0gPSB7XG4gICAgICAgIGV4cG9ydHM6IHt9LFxuICAgICAgICBmYWN0b3J5OiBmdW5jdGlvbigpIHtcbiAgICAgICAgICB2YXIgbW9kdWxlID0gdGhpcyxcbiAgICAgICAgICAgIHJldHVybkV4cG9ydHMgPSBmYWN0b3J5LmFwcGx5KHRoaXMsIGRlcHMubWFwKGZ1bmN0aW9uKGRlcCkge1xuICAgICAgICAgICAgICBzd2l0Y2ggKGRlcCkge1xuICAgICAgICAgICAgICAgIGNhc2UgXCJyZXF1aXJlXCI6XG4gICAgICAgICAgICAgICAgICByZXR1cm4gcmVxO1xuICAgICAgICAgICAgICAgIGNhc2UgXCJleHBvcnRzXCI6XG4gICAgICAgICAgICAgICAgICByZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG4gICAgICAgICAgICAgICAgY2FzZSBcIm1vZHVsZVwiOlxuICAgICAgICAgICAgICAgICAgcmV0dXJuIG1vZHVsZTtcbiAgICAgICAgICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgICAgICAgICAgcmV0dXJuIHJlcShkZXApXG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pKTtcbiAgICAgICAgICByZXR1cm4gcmV0dXJuRXhwb3J0cyAmJiAobW9kdWxlLmV4cG9ydHMgPSByZXR1cm5FeHBvcnRzKSwgbW9kdWxlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9LCB3aW5kb3cuZGVmaW5lLmFtZCA9IHt9LCBhY2VxdWlyZS50bG5zID0ge30sIHdpbmRvdy5pbml0QmFzZVVybHMgPSBmdW5jdGlvbih0b3BMZXZlbE5hbWVzcGFjZXMpIHtcbiAgICAgIGZvciAodmFyIGkgaW4gdG9wTGV2ZWxOYW1lc3BhY2VzKSBhY2VxdWlyZS50bG5zW2ldID0gdG9wTGV2ZWxOYW1lc3BhY2VzW2ldXG4gICAgfSwgd2luZG93LmluaXRTZW5kZXIgPSBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBFdmVudEVtaXR0ZXIgPSB3aW5kb3cuYWNlcXVpcmUoXCJhY2UvbGliL2V2ZW50X2VtaXR0ZXJcIikuRXZlbnRFbWl0dGVyLFxuICAgICAgICBvb3AgPSB3aW5kb3cuYWNlcXVpcmUoXCJhY2UvbGliL29vcFwiKSxcbiAgICAgICAgU2VuZGVyID0gZnVuY3Rpb24oKSB7fTtcbiAgICAgIHJldHVybiBmdW5jdGlvbigpIHtcbiAgICAgICAgb29wLmltcGxlbWVudCh0aGlzLCBFdmVudEVtaXR0ZXIpLCB0aGlzLmNhbGxiYWNrID0gZnVuY3Rpb24oZGF0YSwgY2FsbGJhY2tJZCkge1xuICAgICAgICAgIHBvc3RNZXNzYWdlKHtcbiAgICAgICAgICAgIHR5cGU6IFwiY2FsbFwiLFxuICAgICAgICAgICAgaWQ6IGNhbGxiYWNrSWQsXG4gICAgICAgICAgICBkYXRhOiBkYXRhXG4gICAgICAgICAgfSlcbiAgICAgICAgfSwgdGhpcy5lbWl0ID0gZnVuY3Rpb24obmFtZSwgZGF0YSkge1xuICAgICAgICAgIHBvc3RNZXNzYWdlKHtcbiAgICAgICAgICAgIHR5cGU6IFwiZXZlbnRcIixcbiAgICAgICAgICAgIG5hbWU6IG5hbWUsXG4gICAgICAgICAgICBkYXRhOiBkYXRhXG4gICAgICAgICAgfSlcbiAgICAgICAgfVxuICAgICAgfS5jYWxsKFNlbmRlci5wcm90b3R5cGUpLCBuZXcgU2VuZGVyXG4gICAgfTtcbiAgICB2YXIgbWFpbiA9IHdpbmRvdy5tYWluID0gbnVsbCxcbiAgICAgIHNlbmRlciA9IHdpbmRvdy5zZW5kZXIgPSBudWxsO1xuICAgIHdpbmRvdy5vbm1lc3NhZ2UgPSBmdW5jdGlvbihlKSB7XG4gICAgICB2YXIgbXNnID0gZS5kYXRhO1xuICAgICAgaWYgKG1zZy5ldmVudCAmJiBzZW5kZXIpIHNlbmRlci5fc2lnbmFsKG1zZy5ldmVudCwgbXNnLmRhdGEpO1xuICAgICAgZWxzZSBpZiAobXNnLmNvbW1hbmQpXG4gICAgICAgIGlmIChtYWluW21zZy5jb21tYW5kXSkgbWFpblttc2cuY29tbWFuZF0uYXBwbHkobWFpbiwgbXNnLmFyZ3MpO1xuICAgICAgICBlbHNlIHtcbiAgICAgICAgICBpZiAoIXdpbmRvd1ttc2cuY29tbWFuZF0pIHRocm93IEVycm9yKFwiVW5rbm93biBjb21tYW5kOlwiICsgbXNnLmNvbW1hbmQpO1xuICAgICAgICAgIHdpbmRvd1ttc2cuY29tbWFuZF0uYXBwbHkod2luZG93LCBtc2cuYXJncylcbiAgICAgICAgfVxuICAgICAgZWxzZSBpZiAobXNnLmluaXQpIHtcbiAgICAgICAgd2luZG93LmluaXRCYXNlVXJscyhtc2cudGxucyksIGFjZXF1aXJlKFwiYWNlL2xpYi9lczUtc2hpbVwiKSwgc2VuZGVyID0gd2luZG93LnNlbmRlciA9IHdpbmRvdy5pbml0U2VuZGVyKCk7XG4gICAgICAgIHZhciBjbGF6eiA9IGFjZXF1aXJlKG1zZy5tb2R1bGUpW21zZy5jbGFzc25hbWVdO1xuICAgICAgICBtYWluID0gd2luZG93Lm1haW4gPSBuZXcgY2xhenooc2VuZGVyKVxuICAgICAgfVxuICAgIH1cbiAgfVxufSh0aGlzKSwgYWNlLmRlZmluZShcImFjZS9saWIvb29wXCIsIFtcInJlcXVpcmVcIiwgXCJleHBvcnRzXCIsIFwibW9kdWxlXCJdLCBmdW5jdGlvbihhY2VxdWlyZSwgZXhwb3J0cykge1xuICBcInVzZSBzdHJpY3RcIjtcbiAgZXhwb3J0cy5pbmhlcml0cyA9IGZ1bmN0aW9uKGN0b3IsIHN1cGVyQ3Rvcikge1xuICAgIGN0b3Iuc3VwZXJfID0gc3VwZXJDdG9yLCBjdG9yLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUoc3VwZXJDdG9yLnByb3RvdHlwZSwge1xuICAgICAgY29uc3RydWN0b3I6IHtcbiAgICAgICAgdmFsdWU6IGN0b3IsXG4gICAgICAgIGVudW1lcmFibGU6ICExLFxuICAgICAgICB3cml0YWJsZTogITAsXG4gICAgICAgIGNvbmZpZ3VyYWJsZTogITBcbiAgICAgIH1cbiAgICB9KVxuICB9LCBleHBvcnRzLm1peGluID0gZnVuY3Rpb24ob2JqLCBtaXhpbikge1xuICAgIGZvciAodmFyIGtleSBpbiBtaXhpbikgb2JqW2tleV0gPSBtaXhpbltrZXldO1xuICAgIHJldHVybiBvYmpcbiAgfSwgZXhwb3J0cy5pbXBsZW1lbnQgPSBmdW5jdGlvbihwcm90bywgbWl4aW4pIHtcbiAgICBleHBvcnRzLm1peGluKHByb3RvLCBtaXhpbilcbiAgfVxufSksIGFjZS5kZWZpbmUoXCJhY2UvcmFuZ2VcIiwgW1wicmVxdWlyZVwiLCBcImV4cG9ydHNcIiwgXCJtb2R1bGVcIl0sIGZ1bmN0aW9uKGFjZXF1aXJlLCBleHBvcnRzKSB7XG4gIFwidXNlIHN0cmljdFwiO1xuICB2YXIgY29tcGFyZVBvaW50cyA9IGZ1bmN0aW9uKHAxLCBwMikge1xuICAgICAgcmV0dXJuIHAxLnJvdyAtIHAyLnJvdyB8fCBwMS5jb2x1bW4gLSBwMi5jb2x1bW5cbiAgICB9LFxuICAgIFJhbmdlID0gZnVuY3Rpb24oc3RhcnRSb3csIHN0YXJ0Q29sdW1uLCBlbmRSb3csIGVuZENvbHVtbikge1xuICAgICAgdGhpcy5zdGFydCA9IHtcbiAgICAgICAgcm93OiBzdGFydFJvdyxcbiAgICAgICAgY29sdW1uOiBzdGFydENvbHVtblxuICAgICAgfSwgdGhpcy5lbmQgPSB7XG4gICAgICAgIHJvdzogZW5kUm93LFxuICAgICAgICBjb2x1bW46IGVuZENvbHVtblxuICAgICAgfVxuICAgIH07XG4gIChmdW5jdGlvbigpIHtcbiAgICB0aGlzLmlzRXF1YWwgPSBmdW5jdGlvbihyYW5nZSkge1xuICAgICAgcmV0dXJuIHRoaXMuc3RhcnQucm93ID09PSByYW5nZS5zdGFydC5yb3cgJiYgdGhpcy5lbmQucm93ID09PSByYW5nZS5lbmQucm93ICYmIHRoaXMuc3RhcnQuY29sdW1uID09PSByYW5nZS5zdGFydC5jb2x1bW4gJiYgdGhpcy5lbmQuY29sdW1uID09PSByYW5nZS5lbmQuY29sdW1uXG4gICAgfSwgdGhpcy50b1N0cmluZyA9IGZ1bmN0aW9uKCkge1xuICAgICAgcmV0dXJuIFwiUmFuZ2U6IFtcIiArIHRoaXMuc3RhcnQucm93ICsgXCIvXCIgKyB0aGlzLnN0YXJ0LmNvbHVtbiArIFwiXSAtPiBbXCIgKyB0aGlzLmVuZC5yb3cgKyBcIi9cIiArIHRoaXMuZW5kLmNvbHVtbiArIFwiXVwiXG4gICAgfSwgdGhpcy5jb250YWlucyA9IGZ1bmN0aW9uKHJvdywgY29sdW1uKSB7XG4gICAgICByZXR1cm4gMCA9PSB0aGlzLmNvbXBhcmUocm93LCBjb2x1bW4pXG4gICAgfSwgdGhpcy5jb21wYXJlUmFuZ2UgPSBmdW5jdGlvbihyYW5nZSkge1xuICAgICAgdmFyIGNtcCwgZW5kID0gcmFuZ2UuZW5kLFxuICAgICAgICBzdGFydCA9IHJhbmdlLnN0YXJ0O1xuICAgICAgcmV0dXJuIGNtcCA9IHRoaXMuY29tcGFyZShlbmQucm93LCBlbmQuY29sdW1uKSwgMSA9PSBjbXAgPyAoY21wID0gdGhpcy5jb21wYXJlKHN0YXJ0LnJvdywgc3RhcnQuY29sdW1uKSwgMSA9PSBjbXAgPyAyIDogMCA9PSBjbXAgPyAxIDogMCkgOiAtMSA9PSBjbXAgPyAtMiA6IChjbXAgPSB0aGlzLmNvbXBhcmUoc3RhcnQucm93LCBzdGFydC5jb2x1bW4pLCAtMSA9PSBjbXAgPyAtMSA6IDEgPT0gY21wID8gNDIgOiAwKVxuICAgIH0sIHRoaXMuY29tcGFyZVBvaW50ID0gZnVuY3Rpb24ocCkge1xuICAgICAgcmV0dXJuIHRoaXMuY29tcGFyZShwLnJvdywgcC5jb2x1bW4pXG4gICAgfSwgdGhpcy5jb250YWluc1JhbmdlID0gZnVuY3Rpb24ocmFuZ2UpIHtcbiAgICAgIHJldHVybiAwID09IHRoaXMuY29tcGFyZVBvaW50KHJhbmdlLnN0YXJ0KSAmJiAwID09IHRoaXMuY29tcGFyZVBvaW50KHJhbmdlLmVuZClcbiAgICB9LCB0aGlzLmludGVyc2VjdHMgPSBmdW5jdGlvbihyYW5nZSkge1xuICAgICAgdmFyIGNtcCA9IHRoaXMuY29tcGFyZVJhbmdlKHJhbmdlKTtcbiAgICAgIHJldHVybiAtMSA9PSBjbXAgfHwgMCA9PSBjbXAgfHwgMSA9PSBjbXBcbiAgICB9LCB0aGlzLmlzRW5kID0gZnVuY3Rpb24ocm93LCBjb2x1bW4pIHtcbiAgICAgIHJldHVybiB0aGlzLmVuZC5yb3cgPT0gcm93ICYmIHRoaXMuZW5kLmNvbHVtbiA9PSBjb2x1bW5cbiAgICB9LCB0aGlzLmlzU3RhcnQgPSBmdW5jdGlvbihyb3csIGNvbHVtbikge1xuICAgICAgcmV0dXJuIHRoaXMuc3RhcnQucm93ID09IHJvdyAmJiB0aGlzLnN0YXJ0LmNvbHVtbiA9PSBjb2x1bW5cbiAgICB9LCB0aGlzLnNldFN0YXJ0ID0gZnVuY3Rpb24ocm93LCBjb2x1bW4pIHtcbiAgICAgIFwib2JqZWN0XCIgPT0gdHlwZW9mIHJvdyA/ICh0aGlzLnN0YXJ0LmNvbHVtbiA9IHJvdy5jb2x1bW4sIHRoaXMuc3RhcnQucm93ID0gcm93LnJvdykgOiAodGhpcy5zdGFydC5yb3cgPSByb3csIHRoaXMuc3RhcnQuY29sdW1uID0gY29sdW1uKVxuICAgIH0sIHRoaXMuc2V0RW5kID0gZnVuY3Rpb24ocm93LCBjb2x1bW4pIHtcbiAgICAgIFwib2JqZWN0XCIgPT0gdHlwZW9mIHJvdyA/ICh0aGlzLmVuZC5jb2x1bW4gPSByb3cuY29sdW1uLCB0aGlzLmVuZC5yb3cgPSByb3cucm93KSA6ICh0aGlzLmVuZC5yb3cgPSByb3csIHRoaXMuZW5kLmNvbHVtbiA9IGNvbHVtbilcbiAgICB9LCB0aGlzLmluc2lkZSA9IGZ1bmN0aW9uKHJvdywgY29sdW1uKSB7XG4gICAgICByZXR1cm4gMCA9PSB0aGlzLmNvbXBhcmUocm93LCBjb2x1bW4pID8gdGhpcy5pc0VuZChyb3csIGNvbHVtbikgfHwgdGhpcy5pc1N0YXJ0KHJvdywgY29sdW1uKSA/ICExIDogITAgOiAhMVxuICAgIH0sIHRoaXMuaW5zaWRlU3RhcnQgPSBmdW5jdGlvbihyb3csIGNvbHVtbikge1xuICAgICAgcmV0dXJuIDAgPT0gdGhpcy5jb21wYXJlKHJvdywgY29sdW1uKSA/IHRoaXMuaXNFbmQocm93LCBjb2x1bW4pID8gITEgOiAhMCA6ICExXG4gICAgfSwgdGhpcy5pbnNpZGVFbmQgPSBmdW5jdGlvbihyb3csIGNvbHVtbikge1xuICAgICAgcmV0dXJuIDAgPT0gdGhpcy5jb21wYXJlKHJvdywgY29sdW1uKSA/IHRoaXMuaXNTdGFydChyb3csIGNvbHVtbikgPyAhMSA6ICEwIDogITFcbiAgICB9LCB0aGlzLmNvbXBhcmUgPSBmdW5jdGlvbihyb3csIGNvbHVtbikge1xuICAgICAgcmV0dXJuIHRoaXMuaXNNdWx0aUxpbmUoKSB8fCByb3cgIT09IHRoaXMuc3RhcnQucm93ID8gdGhpcy5zdGFydC5yb3cgPiByb3cgPyAtMSA6IHJvdyA+IHRoaXMuZW5kLnJvdyA/IDEgOiB0aGlzLnN0YXJ0LnJvdyA9PT0gcm93ID8gY29sdW1uID49IHRoaXMuc3RhcnQuY29sdW1uID8gMCA6IC0xIDogdGhpcy5lbmQucm93ID09PSByb3cgPyB0aGlzLmVuZC5jb2x1bW4gPj0gY29sdW1uID8gMCA6IDEgOiAwIDogdGhpcy5zdGFydC5jb2x1bW4gPiBjb2x1bW4gPyAtMSA6IGNvbHVtbiA+IHRoaXMuZW5kLmNvbHVtbiA/IDEgOiAwXG4gICAgfSwgdGhpcy5jb21wYXJlU3RhcnQgPSBmdW5jdGlvbihyb3csIGNvbHVtbikge1xuICAgICAgcmV0dXJuIHRoaXMuc3RhcnQucm93ID09IHJvdyAmJiB0aGlzLnN0YXJ0LmNvbHVtbiA9PSBjb2x1bW4gPyAtMSA6IHRoaXMuY29tcGFyZShyb3csIGNvbHVtbilcbiAgICB9LCB0aGlzLmNvbXBhcmVFbmQgPSBmdW5jdGlvbihyb3csIGNvbHVtbikge1xuICAgICAgcmV0dXJuIHRoaXMuZW5kLnJvdyA9PSByb3cgJiYgdGhpcy5lbmQuY29sdW1uID09IGNvbHVtbiA/IDEgOiB0aGlzLmNvbXBhcmUocm93LCBjb2x1bW4pXG4gICAgfSwgdGhpcy5jb21wYXJlSW5zaWRlID0gZnVuY3Rpb24ocm93LCBjb2x1bW4pIHtcbiAgICAgIHJldHVybiB0aGlzLmVuZC5yb3cgPT0gcm93ICYmIHRoaXMuZW5kLmNvbHVtbiA9PSBjb2x1bW4gPyAxIDogdGhpcy5zdGFydC5yb3cgPT0gcm93ICYmIHRoaXMuc3RhcnQuY29sdW1uID09IGNvbHVtbiA/IC0xIDogdGhpcy5jb21wYXJlKHJvdywgY29sdW1uKVxuICAgIH0sIHRoaXMuY2xpcFJvd3MgPSBmdW5jdGlvbihmaXJzdFJvdywgbGFzdFJvdykge1xuICAgICAgaWYgKHRoaXMuZW5kLnJvdyA+IGxhc3RSb3cpIHZhciBlbmQgPSB7XG4gICAgICAgIHJvdzogbGFzdFJvdyArIDEsXG4gICAgICAgIGNvbHVtbjogMFxuICAgICAgfTtcbiAgICAgIGVsc2UgaWYgKGZpcnN0Um93ID4gdGhpcy5lbmQucm93KSB2YXIgZW5kID0ge1xuICAgICAgICByb3c6IGZpcnN0Um93LFxuICAgICAgICBjb2x1bW46IDBcbiAgICAgIH07XG4gICAgICBpZiAodGhpcy5zdGFydC5yb3cgPiBsYXN0Um93KSB2YXIgc3RhcnQgPSB7XG4gICAgICAgIHJvdzogbGFzdFJvdyArIDEsXG4gICAgICAgIGNvbHVtbjogMFxuICAgICAgfTtcbiAgICAgIGVsc2UgaWYgKGZpcnN0Um93ID4gdGhpcy5zdGFydC5yb3cpIHZhciBzdGFydCA9IHtcbiAgICAgICAgcm93OiBmaXJzdFJvdyxcbiAgICAgICAgY29sdW1uOiAwXG4gICAgICB9O1xuICAgICAgcmV0dXJuIFJhbmdlLmZyb21Qb2ludHMoc3RhcnQgfHwgdGhpcy5zdGFydCwgZW5kIHx8IHRoaXMuZW5kKVxuICAgIH0sIHRoaXMuZXh0ZW5kID0gZnVuY3Rpb24ocm93LCBjb2x1bW4pIHtcbiAgICAgIHZhciBjbXAgPSB0aGlzLmNvbXBhcmUocm93LCBjb2x1bW4pO1xuICAgICAgaWYgKDAgPT0gY21wKSByZXR1cm4gdGhpcztcbiAgICAgIGlmICgtMSA9PSBjbXApIHZhciBzdGFydCA9IHtcbiAgICAgICAgcm93OiByb3csXG4gICAgICAgIGNvbHVtbjogY29sdW1uXG4gICAgICB9O1xuICAgICAgZWxzZSB2YXIgZW5kID0ge1xuICAgICAgICByb3c6IHJvdyxcbiAgICAgICAgY29sdW1uOiBjb2x1bW5cbiAgICAgIH07XG4gICAgICByZXR1cm4gUmFuZ2UuZnJvbVBvaW50cyhzdGFydCB8fCB0aGlzLnN0YXJ0LCBlbmQgfHwgdGhpcy5lbmQpXG4gICAgfSwgdGhpcy5pc0VtcHR5ID0gZnVuY3Rpb24oKSB7XG4gICAgICByZXR1cm4gdGhpcy5zdGFydC5yb3cgPT09IHRoaXMuZW5kLnJvdyAmJiB0aGlzLnN0YXJ0LmNvbHVtbiA9PT0gdGhpcy5lbmQuY29sdW1uXG4gICAgfSwgdGhpcy5pc011bHRpTGluZSA9IGZ1bmN0aW9uKCkge1xuICAgICAgcmV0dXJuIHRoaXMuc3RhcnQucm93ICE9PSB0aGlzLmVuZC5yb3dcbiAgICB9LCB0aGlzLmNsb25lID0gZnVuY3Rpb24oKSB7XG4gICAgICByZXR1cm4gUmFuZ2UuZnJvbVBvaW50cyh0aGlzLnN0YXJ0LCB0aGlzLmVuZClcbiAgICB9LCB0aGlzLmNvbGxhcHNlUm93cyA9IGZ1bmN0aW9uKCkge1xuICAgICAgcmV0dXJuIDAgPT0gdGhpcy5lbmQuY29sdW1uID8gbmV3IFJhbmdlKHRoaXMuc3RhcnQucm93LCAwLCBNYXRoLm1heCh0aGlzLnN0YXJ0LnJvdywgdGhpcy5lbmQucm93IC0gMSksIDApIDogbmV3IFJhbmdlKHRoaXMuc3RhcnQucm93LCAwLCB0aGlzLmVuZC5yb3csIDApXG4gICAgfSwgdGhpcy50b1NjcmVlblJhbmdlID0gZnVuY3Rpb24oc2Vzc2lvbikge1xuICAgICAgdmFyIHNjcmVlblBvc1N0YXJ0ID0gc2Vzc2lvbi5kb2N1bWVudFRvU2NyZWVuUG9zaXRpb24odGhpcy5zdGFydCksXG4gICAgICAgIHNjcmVlblBvc0VuZCA9IHNlc3Npb24uZG9jdW1lbnRUb1NjcmVlblBvc2l0aW9uKHRoaXMuZW5kKTtcbiAgICAgIHJldHVybiBuZXcgUmFuZ2Uoc2NyZWVuUG9zU3RhcnQucm93LCBzY3JlZW5Qb3NTdGFydC5jb2x1bW4sIHNjcmVlblBvc0VuZC5yb3csIHNjcmVlblBvc0VuZC5jb2x1bW4pXG4gICAgfSwgdGhpcy5tb3ZlQnkgPSBmdW5jdGlvbihyb3csIGNvbHVtbikge1xuICAgICAgdGhpcy5zdGFydC5yb3cgKz0gcm93LCB0aGlzLnN0YXJ0LmNvbHVtbiArPSBjb2x1bW4sIHRoaXMuZW5kLnJvdyArPSByb3csIHRoaXMuZW5kLmNvbHVtbiArPSBjb2x1bW5cbiAgICB9XG4gIH0pLmNhbGwoUmFuZ2UucHJvdG90eXBlKSwgUmFuZ2UuZnJvbVBvaW50cyA9IGZ1bmN0aW9uKHN0YXJ0LCBlbmQpIHtcbiAgICByZXR1cm4gbmV3IFJhbmdlKHN0YXJ0LnJvdywgc3RhcnQuY29sdW1uLCBlbmQucm93LCBlbmQuY29sdW1uKVxuICB9LCBSYW5nZS5jb21wYXJlUG9pbnRzID0gY29tcGFyZVBvaW50cywgUmFuZ2UuY29tcGFyZVBvaW50cyA9IGZ1bmN0aW9uKHAxLCBwMikge1xuICAgIHJldHVybiBwMS5yb3cgLSBwMi5yb3cgfHwgcDEuY29sdW1uIC0gcDIuY29sdW1uXG4gIH0sIGV4cG9ydHMuUmFuZ2UgPSBSYW5nZVxufSksIGFjZS5kZWZpbmUoXCJhY2UvYXBwbHlfZGVsdGFcIiwgW1wicmVxdWlyZVwiLCBcImV4cG9ydHNcIiwgXCJtb2R1bGVcIl0sIGZ1bmN0aW9uKGFjZXF1aXJlLCBleHBvcnRzKSB7XG4gIFwidXNlIHN0cmljdFwiO1xuICBleHBvcnRzLmFwcGx5RGVsdGEgPSBmdW5jdGlvbihkb2NMaW5lcywgZGVsdGEpIHtcbiAgICB2YXIgcm93ID0gZGVsdGEuc3RhcnQucm93LFxuICAgICAgc3RhcnRDb2x1bW4gPSBkZWx0YS5zdGFydC5jb2x1bW4sXG4gICAgICBsaW5lID0gZG9jTGluZXNbcm93XSB8fCBcIlwiO1xuICAgIHN3aXRjaCAoZGVsdGEuYWN0aW9uKSB7XG4gICAgICBjYXNlIFwiaW5zZXJ0XCI6XG4gICAgICAgIHZhciBsaW5lcyA9IGRlbHRhLmxpbmVzO1xuICAgICAgICBpZiAoMSA9PT0gbGluZXMubGVuZ3RoKSBkb2NMaW5lc1tyb3ddID0gbGluZS5zdWJzdHJpbmcoMCwgc3RhcnRDb2x1bW4pICsgZGVsdGEubGluZXNbMF0gKyBsaW5lLnN1YnN0cmluZyhzdGFydENvbHVtbik7XG4gICAgICAgIGVsc2Uge1xuICAgICAgICAgIHZhciBhcmdzID0gW3JvdywgMV0uY29uY2F0KGRlbHRhLmxpbmVzKTtcbiAgICAgICAgICBkb2NMaW5lcy5zcGxpY2UuYXBwbHkoZG9jTGluZXMsIGFyZ3MpLCBkb2NMaW5lc1tyb3ddID0gbGluZS5zdWJzdHJpbmcoMCwgc3RhcnRDb2x1bW4pICsgZG9jTGluZXNbcm93XSwgZG9jTGluZXNbcm93ICsgZGVsdGEubGluZXMubGVuZ3RoIC0gMV0gKz0gbGluZS5zdWJzdHJpbmcoc3RhcnRDb2x1bW4pXG4gICAgICAgIH1cbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlIFwicmVtb3ZlXCI6XG4gICAgICAgIHZhciBlbmRDb2x1bW4gPSBkZWx0YS5lbmQuY29sdW1uLFxuICAgICAgICAgIGVuZFJvdyA9IGRlbHRhLmVuZC5yb3c7XG4gICAgICAgIHJvdyA9PT0gZW5kUm93ID8gZG9jTGluZXNbcm93XSA9IGxpbmUuc3Vic3RyaW5nKDAsIHN0YXJ0Q29sdW1uKSArIGxpbmUuc3Vic3RyaW5nKGVuZENvbHVtbikgOiBkb2NMaW5lcy5zcGxpY2Uocm93LCBlbmRSb3cgLSByb3cgKyAxLCBsaW5lLnN1YnN0cmluZygwLCBzdGFydENvbHVtbikgKyBkb2NMaW5lc1tlbmRSb3ddLnN1YnN0cmluZyhlbmRDb2x1bW4pKVxuICAgIH1cbiAgfVxufSksIGFjZS5kZWZpbmUoXCJhY2UvbGliL2V2ZW50X2VtaXR0ZXJcIiwgW1wicmVxdWlyZVwiLCBcImV4cG9ydHNcIiwgXCJtb2R1bGVcIl0sIGZ1bmN0aW9uKGFjZXF1aXJlLCBleHBvcnRzKSB7XG4gIFwidXNlIHN0cmljdFwiO1xuICB2YXIgRXZlbnRFbWl0dGVyID0ge30sXG4gICAgc3RvcFByb3BhZ2F0aW9uID0gZnVuY3Rpb24oKSB7XG4gICAgICB0aGlzLnByb3BhZ2F0aW9uU3RvcHBlZCA9ICEwXG4gICAgfSxcbiAgICBwcmV2ZW50RGVmYXVsdCA9IGZ1bmN0aW9uKCkge1xuICAgICAgdGhpcy5kZWZhdWx0UHJldmVudGVkID0gITBcbiAgICB9O1xuICBFdmVudEVtaXR0ZXIuX2VtaXQgPSBFdmVudEVtaXR0ZXIuX2Rpc3BhdGNoRXZlbnQgPSBmdW5jdGlvbihldmVudE5hbWUsIGUpIHtcbiAgICB0aGlzLl9ldmVudFJlZ2lzdHJ5IHx8ICh0aGlzLl9ldmVudFJlZ2lzdHJ5ID0ge30pLCB0aGlzLl9kZWZhdWx0SGFuZGxlcnMgfHwgKHRoaXMuX2RlZmF1bHRIYW5kbGVycyA9IHt9KTtcbiAgICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRSZWdpc3RyeVtldmVudE5hbWVdIHx8IFtdLFxuICAgICAgZGVmYXVsdEhhbmRsZXIgPSB0aGlzLl9kZWZhdWx0SGFuZGxlcnNbZXZlbnROYW1lXTtcbiAgICBpZiAobGlzdGVuZXJzLmxlbmd0aCB8fCBkZWZhdWx0SGFuZGxlcikge1xuICAgICAgXCJvYmplY3RcIiA9PSB0eXBlb2YgZSAmJiBlIHx8IChlID0ge30pLCBlLnR5cGUgfHwgKGUudHlwZSA9IGV2ZW50TmFtZSksIGUuc3RvcFByb3BhZ2F0aW9uIHx8IChlLnN0b3BQcm9wYWdhdGlvbiA9IHN0b3BQcm9wYWdhdGlvbiksIGUucHJldmVudERlZmF1bHQgfHwgKGUucHJldmVudERlZmF1bHQgPSBwcmV2ZW50RGVmYXVsdCksIGxpc3RlbmVycyA9IGxpc3RlbmVycy5zbGljZSgpO1xuICAgICAgZm9yICh2YXIgaSA9IDA7IGxpc3RlbmVycy5sZW5ndGggPiBpICYmIChsaXN0ZW5lcnNbaV0oZSwgdGhpcyksICFlLnByb3BhZ2F0aW9uU3RvcHBlZCk7IGkrKyk7XG4gICAgICByZXR1cm4gZGVmYXVsdEhhbmRsZXIgJiYgIWUuZGVmYXVsdFByZXZlbnRlZCA/IGRlZmF1bHRIYW5kbGVyKGUsIHRoaXMpIDogdm9pZCAwXG4gICAgfVxuICB9LCBFdmVudEVtaXR0ZXIuX3NpZ25hbCA9IGZ1bmN0aW9uKGV2ZW50TmFtZSwgZSkge1xuICAgIHZhciBsaXN0ZW5lcnMgPSAodGhpcy5fZXZlbnRSZWdpc3RyeSB8fCB7fSlbZXZlbnROYW1lXTtcbiAgICBpZiAobGlzdGVuZXJzKSB7XG4gICAgICBsaXN0ZW5lcnMgPSBsaXN0ZW5lcnMuc2xpY2UoKTtcbiAgICAgIGZvciAodmFyIGkgPSAwOyBsaXN0ZW5lcnMubGVuZ3RoID4gaTsgaSsrKSBsaXN0ZW5lcnNbaV0oZSwgdGhpcylcbiAgICB9XG4gIH0sIEV2ZW50RW1pdHRlci5vbmNlID0gZnVuY3Rpb24oZXZlbnROYW1lLCBjYWxsYmFjaykge1xuICAgIHZhciBfc2VsZiA9IHRoaXM7XG4gICAgY2FsbGJhY2sgJiYgdGhpcy5hZGRFdmVudExpc3RlbmVyKGV2ZW50TmFtZSwgZnVuY3Rpb24gbmV3Q2FsbGJhY2soKSB7XG4gICAgICBfc2VsZi5yZW1vdmVFdmVudExpc3RlbmVyKGV2ZW50TmFtZSwgbmV3Q2FsbGJhY2spLCBjYWxsYmFjay5hcHBseShudWxsLCBhcmd1bWVudHMpXG4gICAgfSlcbiAgfSwgRXZlbnRFbWl0dGVyLnNldERlZmF1bHRIYW5kbGVyID0gZnVuY3Rpb24oZXZlbnROYW1lLCBjYWxsYmFjaykge1xuICAgIHZhciBoYW5kbGVycyA9IHRoaXMuX2RlZmF1bHRIYW5kbGVycztcbiAgICBpZiAoaGFuZGxlcnMgfHwgKGhhbmRsZXJzID0gdGhpcy5fZGVmYXVsdEhhbmRsZXJzID0ge1xuICAgICAgICBfZGlzYWJsZWRfOiB7fVxuICAgICAgfSksIGhhbmRsZXJzW2V2ZW50TmFtZV0pIHtcbiAgICAgIHZhciBvbGQgPSBoYW5kbGVyc1tldmVudE5hbWVdLFxuICAgICAgICBkaXNhYmxlZCA9IGhhbmRsZXJzLl9kaXNhYmxlZF9bZXZlbnROYW1lXTtcbiAgICAgIGRpc2FibGVkIHx8IChoYW5kbGVycy5fZGlzYWJsZWRfW2V2ZW50TmFtZV0gPSBkaXNhYmxlZCA9IFtdKSwgZGlzYWJsZWQucHVzaChvbGQpO1xuICAgICAgdmFyIGkgPSBkaXNhYmxlZC5pbmRleE9mKGNhbGxiYWNrKTsgLSAxICE9IGkgJiYgZGlzYWJsZWQuc3BsaWNlKGksIDEpXG4gICAgfVxuICAgIGhhbmRsZXJzW2V2ZW50TmFtZV0gPSBjYWxsYmFja1xuICB9LCBFdmVudEVtaXR0ZXIucmVtb3ZlRGVmYXVsdEhhbmRsZXIgPSBmdW5jdGlvbihldmVudE5hbWUsIGNhbGxiYWNrKSB7XG4gICAgdmFyIGhhbmRsZXJzID0gdGhpcy5fZGVmYXVsdEhhbmRsZXJzO1xuICAgIGlmIChoYW5kbGVycykge1xuICAgICAgdmFyIGRpc2FibGVkID0gaGFuZGxlcnMuX2Rpc2FibGVkX1tldmVudE5hbWVdO1xuICAgICAgaWYgKGhhbmRsZXJzW2V2ZW50TmFtZV0gPT0gY2FsbGJhY2spIGhhbmRsZXJzW2V2ZW50TmFtZV0sIGRpc2FibGVkICYmIHRoaXMuc2V0RGVmYXVsdEhhbmRsZXIoZXZlbnROYW1lLCBkaXNhYmxlZC5wb3AoKSk7XG4gICAgICBlbHNlIGlmIChkaXNhYmxlZCkge1xuICAgICAgICB2YXIgaSA9IGRpc2FibGVkLmluZGV4T2YoY2FsbGJhY2spOyAtIDEgIT0gaSAmJiBkaXNhYmxlZC5zcGxpY2UoaSwgMSlcbiAgICAgIH1cbiAgICB9XG4gIH0sIEV2ZW50RW1pdHRlci5vbiA9IEV2ZW50RW1pdHRlci5hZGRFdmVudExpc3RlbmVyID0gZnVuY3Rpb24oZXZlbnROYW1lLCBjYWxsYmFjaywgY2FwdHVyaW5nKSB7XG4gICAgdGhpcy5fZXZlbnRSZWdpc3RyeSA9IHRoaXMuX2V2ZW50UmVnaXN0cnkgfHwge307XG4gICAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50UmVnaXN0cnlbZXZlbnROYW1lXTtcbiAgICByZXR1cm4gbGlzdGVuZXJzIHx8IChsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudFJlZ2lzdHJ5W2V2ZW50TmFtZV0gPSBbXSksIC0xID09IGxpc3RlbmVycy5pbmRleE9mKGNhbGxiYWNrKSAmJiBsaXN0ZW5lcnNbY2FwdHVyaW5nID8gXCJ1bnNoaWZ0XCIgOiBcInB1c2hcIl0oY2FsbGJhY2spLCBjYWxsYmFja1xuICB9LCBFdmVudEVtaXR0ZXIub2ZmID0gRXZlbnRFbWl0dGVyLnJlbW92ZUxpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnJlbW92ZUV2ZW50TGlzdGVuZXIgPSBmdW5jdGlvbihldmVudE5hbWUsIGNhbGxiYWNrKSB7XG4gICAgdGhpcy5fZXZlbnRSZWdpc3RyeSA9IHRoaXMuX2V2ZW50UmVnaXN0cnkgfHwge307XG4gICAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50UmVnaXN0cnlbZXZlbnROYW1lXTtcbiAgICBpZiAobGlzdGVuZXJzKSB7XG4gICAgICB2YXIgaW5kZXggPSBsaXN0ZW5lcnMuaW5kZXhPZihjYWxsYmFjayk7IC0gMSAhPT0gaW5kZXggJiYgbGlzdGVuZXJzLnNwbGljZShpbmRleCwgMSlcbiAgICB9XG4gIH0sIEV2ZW50RW1pdHRlci5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbihldmVudE5hbWUpIHtcbiAgICB0aGlzLl9ldmVudFJlZ2lzdHJ5ICYmICh0aGlzLl9ldmVudFJlZ2lzdHJ5W2V2ZW50TmFtZV0gPSBbXSlcbiAgfSwgZXhwb3J0cy5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXJcbn0pLCBhY2UuZGVmaW5lKFwiYWNlL2FuY2hvclwiLCBbXCJyZXF1aXJlXCIsIFwiZXhwb3J0c1wiLCBcIm1vZHVsZVwiLCBcImFjZS9saWIvb29wXCIsIFwiYWNlL2xpYi9ldmVudF9lbWl0dGVyXCJdLCBmdW5jdGlvbihhY2VxdWlyZSwgZXhwb3J0cykge1xuICBcInVzZSBzdHJpY3RcIjtcbiAgdmFyIG9vcCA9IGFjZXF1aXJlKFwiLi9saWIvb29wXCIpLFxuICAgIEV2ZW50RW1pdHRlciA9IGFjZXF1aXJlKFwiLi9saWIvZXZlbnRfZW1pdHRlclwiKS5FdmVudEVtaXR0ZXIsXG4gICAgQW5jaG9yID0gZXhwb3J0cy5BbmNob3IgPSBmdW5jdGlvbihkb2MsIHJvdywgY29sdW1uKSB7XG4gICAgICB0aGlzLiRvbkNoYW5nZSA9IHRoaXMub25DaGFuZ2UuYmluZCh0aGlzKSwgdGhpcy5hdHRhY2goZG9jKSwgY29sdW1uID09PSB2b2lkIDAgPyB0aGlzLnNldFBvc2l0aW9uKHJvdy5yb3csIHJvdy5jb2x1bW4pIDogdGhpcy5zZXRQb3NpdGlvbihyb3csIGNvbHVtbilcbiAgICB9O1xuICAoZnVuY3Rpb24oKSB7XG4gICAgZnVuY3Rpb24gJHBvaW50c0luT3JkZXIocG9pbnQxLCBwb2ludDIsIGVxdWFsUG9pbnRzSW5PcmRlcikge1xuICAgICAgdmFyIGJDb2xJc0FmdGVyID0gZXF1YWxQb2ludHNJbk9yZGVyID8gcG9pbnQxLmNvbHVtbiA8PSBwb2ludDIuY29sdW1uIDogcG9pbnQxLmNvbHVtbiA8IHBvaW50Mi5jb2x1bW47XG4gICAgICByZXR1cm4gcG9pbnQxLnJvdyA8IHBvaW50Mi5yb3cgfHwgcG9pbnQxLnJvdyA9PSBwb2ludDIucm93ICYmIGJDb2xJc0FmdGVyXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gJGdldFRyYW5zZm9ybWVkUG9pbnQoZGVsdGEsIHBvaW50LCBtb3ZlSWZFcXVhbCkge1xuICAgICAgdmFyIGRlbHRhSXNJbnNlcnQgPSBcImluc2VydFwiID09IGRlbHRhLmFjdGlvbixcbiAgICAgICAgZGVsdGFSb3dTaGlmdCA9IChkZWx0YUlzSW5zZXJ0ID8gMSA6IC0xKSAqIChkZWx0YS5lbmQucm93IC0gZGVsdGEuc3RhcnQucm93KSxcbiAgICAgICAgZGVsdGFDb2xTaGlmdCA9IChkZWx0YUlzSW5zZXJ0ID8gMSA6IC0xKSAqIChkZWx0YS5lbmQuY29sdW1uIC0gZGVsdGEuc3RhcnQuY29sdW1uKSxcbiAgICAgICAgZGVsdGFTdGFydCA9IGRlbHRhLnN0YXJ0LFxuICAgICAgICBkZWx0YUVuZCA9IGRlbHRhSXNJbnNlcnQgPyBkZWx0YVN0YXJ0IDogZGVsdGEuZW5kO1xuICAgICAgcmV0dXJuICRwb2ludHNJbk9yZGVyKHBvaW50LCBkZWx0YVN0YXJ0LCBtb3ZlSWZFcXVhbCkgPyB7XG4gICAgICAgIHJvdzogcG9pbnQucm93LFxuICAgICAgICBjb2x1bW46IHBvaW50LmNvbHVtblxuICAgICAgfSA6ICRwb2ludHNJbk9yZGVyKGRlbHRhRW5kLCBwb2ludCwgIW1vdmVJZkVxdWFsKSA/IHtcbiAgICAgICAgcm93OiBwb2ludC5yb3cgKyBkZWx0YVJvd1NoaWZ0LFxuICAgICAgICBjb2x1bW46IHBvaW50LmNvbHVtbiArIChwb2ludC5yb3cgPT0gZGVsdGFFbmQucm93ID8gZGVsdGFDb2xTaGlmdCA6IDApXG4gICAgICB9IDoge1xuICAgICAgICByb3c6IGRlbHRhU3RhcnQucm93LFxuICAgICAgICBjb2x1bW46IGRlbHRhU3RhcnQuY29sdW1uXG4gICAgICB9XG4gICAgfVxuICAgIG9vcC5pbXBsZW1lbnQodGhpcywgRXZlbnRFbWl0dGVyKSwgdGhpcy5nZXRQb3NpdGlvbiA9IGZ1bmN0aW9uKCkge1xuICAgICAgcmV0dXJuIHRoaXMuJGNsaXBQb3NpdGlvblRvRG9jdW1lbnQodGhpcy5yb3csIHRoaXMuY29sdW1uKVxuICAgIH0sIHRoaXMuZ2V0RG9jdW1lbnQgPSBmdW5jdGlvbigpIHtcbiAgICAgIHJldHVybiB0aGlzLmRvY3VtZW50XG4gICAgfSwgdGhpcy4kaW5zZXJ0UmlnaHQgPSAhMSwgdGhpcy5vbkNoYW5nZSA9IGZ1bmN0aW9uKGRlbHRhKSB7XG4gICAgICBpZiAoIShkZWx0YS5zdGFydC5yb3cgPT0gZGVsdGEuZW5kLnJvdyAmJiBkZWx0YS5zdGFydC5yb3cgIT0gdGhpcy5yb3cgfHwgZGVsdGEuc3RhcnQucm93ID4gdGhpcy5yb3cpKSB7XG4gICAgICAgIHZhciBwb2ludCA9ICRnZXRUcmFuc2Zvcm1lZFBvaW50KGRlbHRhLCB7XG4gICAgICAgICAgcm93OiB0aGlzLnJvdyxcbiAgICAgICAgICBjb2x1bW46IHRoaXMuY29sdW1uXG4gICAgICAgIH0sIHRoaXMuJGluc2VydFJpZ2h0KTtcbiAgICAgICAgdGhpcy5zZXRQb3NpdGlvbihwb2ludC5yb3csIHBvaW50LmNvbHVtbiwgITApXG4gICAgICB9XG4gICAgfSwgdGhpcy5zZXRQb3NpdGlvbiA9IGZ1bmN0aW9uKHJvdywgY29sdW1uLCBub0NsaXApIHtcbiAgICAgIHZhciBwb3M7XG4gICAgICBpZiAocG9zID0gbm9DbGlwID8ge1xuICAgICAgICAgIHJvdzogcm93LFxuICAgICAgICAgIGNvbHVtbjogY29sdW1uXG4gICAgICAgIH0gOiB0aGlzLiRjbGlwUG9zaXRpb25Ub0RvY3VtZW50KHJvdywgY29sdW1uKSwgdGhpcy5yb3cgIT0gcG9zLnJvdyB8fCB0aGlzLmNvbHVtbiAhPSBwb3MuY29sdW1uKSB7XG4gICAgICAgIHZhciBvbGQgPSB7XG4gICAgICAgICAgcm93OiB0aGlzLnJvdyxcbiAgICAgICAgICBjb2x1bW46IHRoaXMuY29sdW1uXG4gICAgICAgIH07XG4gICAgICAgIHRoaXMucm93ID0gcG9zLnJvdywgdGhpcy5jb2x1bW4gPSBwb3MuY29sdW1uLCB0aGlzLl9zaWduYWwoXCJjaGFuZ2VcIiwge1xuICAgICAgICAgIG9sZDogb2xkLFxuICAgICAgICAgIHZhbHVlOiBwb3NcbiAgICAgICAgfSlcbiAgICAgIH1cbiAgICB9LCB0aGlzLmRldGFjaCA9IGZ1bmN0aW9uKCkge1xuICAgICAgdGhpcy5kb2N1bWVudC5yZW1vdmVFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIHRoaXMuJG9uQ2hhbmdlKVxuICAgIH0sIHRoaXMuYXR0YWNoID0gZnVuY3Rpb24oZG9jKSB7XG4gICAgICB0aGlzLmRvY3VtZW50ID0gZG9jIHx8IHRoaXMuZG9jdW1lbnQsIHRoaXMuZG9jdW1lbnQub24oXCJjaGFuZ2VcIiwgdGhpcy4kb25DaGFuZ2UpXG4gICAgfSwgdGhpcy4kY2xpcFBvc2l0aW9uVG9Eb2N1bWVudCA9IGZ1bmN0aW9uKHJvdywgY29sdW1uKSB7XG4gICAgICB2YXIgcG9zID0ge307XG4gICAgICByZXR1cm4gcm93ID49IHRoaXMuZG9jdW1lbnQuZ2V0TGVuZ3RoKCkgPyAocG9zLnJvdyA9IE1hdGgubWF4KDAsIHRoaXMuZG9jdW1lbnQuZ2V0TGVuZ3RoKCkgLSAxKSwgcG9zLmNvbHVtbiA9IHRoaXMuZG9jdW1lbnQuZ2V0TGluZShwb3Mucm93KS5sZW5ndGgpIDogMCA+IHJvdyA/IChwb3Mucm93ID0gMCwgcG9zLmNvbHVtbiA9IDApIDogKHBvcy5yb3cgPSByb3csIHBvcy5jb2x1bW4gPSBNYXRoLm1pbih0aGlzLmRvY3VtZW50LmdldExpbmUocG9zLnJvdykubGVuZ3RoLCBNYXRoLm1heCgwLCBjb2x1bW4pKSksIDAgPiBjb2x1bW4gJiYgKHBvcy5jb2x1bW4gPSAwKSwgcG9zXG4gICAgfVxuICB9KS5jYWxsKEFuY2hvci5wcm90b3R5cGUpXG59KSwgYWNlLmRlZmluZShcImFjZS9kb2N1bWVudFwiLCBbXCJyZXF1aXJlXCIsIFwiZXhwb3J0c1wiLCBcIm1vZHVsZVwiLCBcImFjZS9saWIvb29wXCIsIFwiYWNlL2FwcGx5X2RlbHRhXCIsIFwiYWNlL2xpYi9ldmVudF9lbWl0dGVyXCIsIFwiYWNlL3JhbmdlXCIsIFwiYWNlL2FuY2hvclwiXSwgZnVuY3Rpb24oYWNlcXVpcmUsIGV4cG9ydHMpIHtcbiAgXCJ1c2Ugc3RyaWN0XCI7XG4gIHZhciBvb3AgPSBhY2VxdWlyZShcIi4vbGliL29vcFwiKSxcbiAgICBhcHBseURlbHRhID0gYWNlcXVpcmUoXCIuL2FwcGx5X2RlbHRhXCIpLmFwcGx5RGVsdGEsXG4gICAgRXZlbnRFbWl0dGVyID0gYWNlcXVpcmUoXCIuL2xpYi9ldmVudF9lbWl0dGVyXCIpLkV2ZW50RW1pdHRlcixcbiAgICBSYW5nZSA9IGFjZXF1aXJlKFwiLi9yYW5nZVwiKS5SYW5nZSxcbiAgICBBbmNob3IgPSBhY2VxdWlyZShcIi4vYW5jaG9yXCIpLkFuY2hvcixcbiAgICBEb2N1bWVudCA9IGZ1bmN0aW9uKHRleHRPckxpbmVzKSB7XG4gICAgICB0aGlzLiRsaW5lcyA9IFtcIlwiXSwgMCA9PT0gdGV4dE9yTGluZXMubGVuZ3RoID8gdGhpcy4kbGluZXMgPSBbXCJcIl0gOiBBcnJheS5pc0FycmF5KHRleHRPckxpbmVzKSA/IHRoaXMuaW5zZXJ0TWVyZ2VkTGluZXMoe1xuICAgICAgICByb3c6IDAsXG4gICAgICAgIGNvbHVtbjogMFxuICAgICAgfSwgdGV4dE9yTGluZXMpIDogdGhpcy5pbnNlcnQoe1xuICAgICAgICByb3c6IDAsXG4gICAgICAgIGNvbHVtbjogMFxuICAgICAgfSwgdGV4dE9yTGluZXMpXG4gICAgfTtcbiAgKGZ1bmN0aW9uKCkge1xuICAgIG9vcC5pbXBsZW1lbnQodGhpcywgRXZlbnRFbWl0dGVyKSwgdGhpcy5zZXRWYWx1ZSA9IGZ1bmN0aW9uKHRleHQpIHtcbiAgICAgIHZhciBsZW4gPSB0aGlzLmdldExlbmd0aCgpIC0gMTtcbiAgICAgIHRoaXMucmVtb3ZlKG5ldyBSYW5nZSgwLCAwLCBsZW4sIHRoaXMuZ2V0TGluZShsZW4pLmxlbmd0aCkpLCB0aGlzLmluc2VydCh7XG4gICAgICAgIHJvdzogMCxcbiAgICAgICAgY29sdW1uOiAwXG4gICAgICB9LCB0ZXh0KVxuICAgIH0sIHRoaXMuZ2V0VmFsdWUgPSBmdW5jdGlvbigpIHtcbiAgICAgIHJldHVybiB0aGlzLmdldEFsbExpbmVzKCkuam9pbih0aGlzLmdldE5ld0xpbmVDaGFyYWN0ZXIoKSlcbiAgICB9LCB0aGlzLmNyZWF0ZUFuY2hvciA9IGZ1bmN0aW9uKHJvdywgY29sdW1uKSB7XG4gICAgICByZXR1cm4gbmV3IEFuY2hvcih0aGlzLCByb3csIGNvbHVtbilcbiAgICB9LCB0aGlzLiRzcGxpdCA9IDAgPT09IFwiYWFhXCIuc3BsaXQoL2EvKS5sZW5ndGggPyBmdW5jdGlvbih0ZXh0KSB7XG4gICAgICByZXR1cm4gdGV4dC5yZXBsYWNlKC9cXHJcXG58XFxyL2csIFwiXFxuXCIpLnNwbGl0KFwiXFxuXCIpXG4gICAgfSA6IGZ1bmN0aW9uKHRleHQpIHtcbiAgICAgIHJldHVybiB0ZXh0LnNwbGl0KC9cXHJcXG58XFxyfFxcbi8pXG4gICAgfSwgdGhpcy4kZGV0ZWN0TmV3TGluZSA9IGZ1bmN0aW9uKHRleHQpIHtcbiAgICAgIHZhciBtYXRjaCA9IHRleHQubWF0Y2goL14uKj8oXFxyXFxufFxccnxcXG4pL20pO1xuICAgICAgdGhpcy4kYXV0b05ld0xpbmUgPSBtYXRjaCA/IG1hdGNoWzFdIDogXCJcXG5cIiwgdGhpcy5fc2lnbmFsKFwiY2hhbmdlTmV3TGluZU1vZGVcIilcbiAgICB9LCB0aGlzLmdldE5ld0xpbmVDaGFyYWN0ZXIgPSBmdW5jdGlvbigpIHtcbiAgICAgIHN3aXRjaCAodGhpcy4kbmV3TGluZU1vZGUpIHtcbiAgICAgICAgY2FzZSBcIndpbmRvd3NcIjpcbiAgICAgICAgICByZXR1cm4gXCJcXHJcXG5cIjtcbiAgICAgICAgY2FzZSBcInVuaXhcIjpcbiAgICAgICAgICByZXR1cm4gXCJcXG5cIjtcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICByZXR1cm4gdGhpcy4kYXV0b05ld0xpbmUgfHwgXCJcXG5cIlxuICAgICAgfVxuICAgIH0sIHRoaXMuJGF1dG9OZXdMaW5lID0gXCJcIiwgdGhpcy4kbmV3TGluZU1vZGUgPSBcImF1dG9cIiwgdGhpcy5zZXROZXdMaW5lTW9kZSA9IGZ1bmN0aW9uKG5ld0xpbmVNb2RlKSB7XG4gICAgICB0aGlzLiRuZXdMaW5lTW9kZSAhPT0gbmV3TGluZU1vZGUgJiYgKHRoaXMuJG5ld0xpbmVNb2RlID0gbmV3TGluZU1vZGUsIHRoaXMuX3NpZ25hbChcImNoYW5nZU5ld0xpbmVNb2RlXCIpKVxuICAgIH0sIHRoaXMuZ2V0TmV3TGluZU1vZGUgPSBmdW5jdGlvbigpIHtcbiAgICAgIHJldHVybiB0aGlzLiRuZXdMaW5lTW9kZVxuICAgIH0sIHRoaXMuaXNOZXdMaW5lID0gZnVuY3Rpb24odGV4dCkge1xuICAgICAgcmV0dXJuIFwiXFxyXFxuXCIgPT0gdGV4dCB8fCBcIlxcclwiID09IHRleHQgfHwgXCJcXG5cIiA9PSB0ZXh0XG4gICAgfSwgdGhpcy5nZXRMaW5lID0gZnVuY3Rpb24ocm93KSB7XG4gICAgICByZXR1cm4gdGhpcy4kbGluZXNbcm93XSB8fCBcIlwiXG4gICAgfSwgdGhpcy5nZXRMaW5lcyA9IGZ1bmN0aW9uKGZpcnN0Um93LCBsYXN0Um93KSB7XG4gICAgICByZXR1cm4gdGhpcy4kbGluZXMuc2xpY2UoZmlyc3RSb3csIGxhc3RSb3cgKyAxKVxuICAgIH0sIHRoaXMuZ2V0QWxsTGluZXMgPSBmdW5jdGlvbigpIHtcbiAgICAgIHJldHVybiB0aGlzLmdldExpbmVzKDAsIHRoaXMuZ2V0TGVuZ3RoKCkpXG4gICAgfSwgdGhpcy5nZXRMZW5ndGggPSBmdW5jdGlvbigpIHtcbiAgICAgIHJldHVybiB0aGlzLiRsaW5lcy5sZW5ndGhcbiAgICB9LCB0aGlzLmdldFRleHRSYW5nZSA9IGZ1bmN0aW9uKHJhbmdlKSB7XG4gICAgICByZXR1cm4gdGhpcy5nZXRMaW5lc0ZvclJhbmdlKHJhbmdlKS5qb2luKHRoaXMuZ2V0TmV3TGluZUNoYXJhY3RlcigpKVxuICAgIH0sIHRoaXMuZ2V0TGluZXNGb3JSYW5nZSA9IGZ1bmN0aW9uKHJhbmdlKSB7XG4gICAgICB2YXIgbGluZXM7XG4gICAgICBpZiAocmFuZ2Uuc3RhcnQucm93ID09PSByYW5nZS5lbmQucm93KSBsaW5lcyA9IFt0aGlzLmdldExpbmUocmFuZ2Uuc3RhcnQucm93KS5zdWJzdHJpbmcocmFuZ2Uuc3RhcnQuY29sdW1uLCByYW5nZS5lbmQuY29sdW1uKV07XG4gICAgICBlbHNlIHtcbiAgICAgICAgbGluZXMgPSB0aGlzLmdldExpbmVzKHJhbmdlLnN0YXJ0LnJvdywgcmFuZ2UuZW5kLnJvdyksIGxpbmVzWzBdID0gKGxpbmVzWzBdIHx8IFwiXCIpLnN1YnN0cmluZyhyYW5nZS5zdGFydC5jb2x1bW4pO1xuICAgICAgICB2YXIgbCA9IGxpbmVzLmxlbmd0aCAtIDE7XG4gICAgICAgIHJhbmdlLmVuZC5yb3cgLSByYW5nZS5zdGFydC5yb3cgPT0gbCAmJiAobGluZXNbbF0gPSBsaW5lc1tsXS5zdWJzdHJpbmcoMCwgcmFuZ2UuZW5kLmNvbHVtbikpXG4gICAgICB9XG4gICAgICByZXR1cm4gbGluZXNcbiAgICB9LCB0aGlzLmluc2VydExpbmVzID0gZnVuY3Rpb24ocm93LCBsaW5lcykge1xuICAgICAgcmV0dXJuIGNvbnNvbGUud2FybihcIlVzZSBvZiBkb2N1bWVudC5pbnNlcnRMaW5lcyBpcyBkZXByZWNhdGVkLiBVc2UgdGhlIGluc2VydEZ1bGxMaW5lcyBtZXRob2QgaW5zdGVhZC5cIiksIHRoaXMuaW5zZXJ0RnVsbExpbmVzKHJvdywgbGluZXMpXG4gICAgfSwgdGhpcy5yZW1vdmVMaW5lcyA9IGZ1bmN0aW9uKGZpcnN0Um93LCBsYXN0Um93KSB7XG4gICAgICByZXR1cm4gY29uc29sZS53YXJuKFwiVXNlIG9mIGRvY3VtZW50LnJlbW92ZUxpbmVzIGlzIGRlcHJlY2F0ZWQuIFVzZSB0aGUgcmVtb3ZlRnVsbExpbmVzIG1ldGhvZCBpbnN0ZWFkLlwiKSwgdGhpcy5yZW1vdmVGdWxsTGluZXMoZmlyc3RSb3csIGxhc3RSb3cpXG4gICAgfSwgdGhpcy5pbnNlcnROZXdMaW5lID0gZnVuY3Rpb24ocG9zaXRpb24pIHtcbiAgICAgIHJldHVybiBjb25zb2xlLndhcm4oXCJVc2Ugb2YgZG9jdW1lbnQuaW5zZXJ0TmV3TGluZSBpcyBkZXByZWNhdGVkLiBVc2UgaW5zZXJ0TWVyZ2VkTGluZXMocG9zaXRpb24sIFsnJywgJyddKSBpbnN0ZWFkLlwiKSwgdGhpcy5pbnNlcnRNZXJnZWRMaW5lcyhwb3NpdGlvbiwgW1wiXCIsIFwiXCJdKVxuICAgIH0sIHRoaXMuaW5zZXJ0ID0gZnVuY3Rpb24ocG9zaXRpb24sIHRleHQpIHtcbiAgICAgIHJldHVybiAxID49IHRoaXMuZ2V0TGVuZ3RoKCkgJiYgdGhpcy4kZGV0ZWN0TmV3TGluZSh0ZXh0KSwgdGhpcy5pbnNlcnRNZXJnZWRMaW5lcyhwb3NpdGlvbiwgdGhpcy4kc3BsaXQodGV4dCkpXG4gICAgfSwgdGhpcy5pbnNlcnRJbkxpbmUgPSBmdW5jdGlvbihwb3NpdGlvbiwgdGV4dCkge1xuICAgICAgdmFyIHN0YXJ0ID0gdGhpcy5jbGlwcGVkUG9zKHBvc2l0aW9uLnJvdywgcG9zaXRpb24uY29sdW1uKSxcbiAgICAgICAgZW5kID0gdGhpcy5wb3MocG9zaXRpb24ucm93LCBwb3NpdGlvbi5jb2x1bW4gKyB0ZXh0Lmxlbmd0aCk7XG4gICAgICByZXR1cm4gdGhpcy5hcHBseURlbHRhKHtcbiAgICAgICAgc3RhcnQ6IHN0YXJ0LFxuICAgICAgICBlbmQ6IGVuZCxcbiAgICAgICAgYWN0aW9uOiBcImluc2VydFwiLFxuICAgICAgICBsaW5lczogW3RleHRdXG4gICAgICB9LCAhMCksIHRoaXMuY2xvbmVQb3MoZW5kKVxuICAgIH0sIHRoaXMuY2xpcHBlZFBvcyA9IGZ1bmN0aW9uKHJvdywgY29sdW1uKSB7XG4gICAgICB2YXIgbGVuZ3RoID0gdGhpcy5nZXRMZW5ndGgoKTtcbiAgICAgIHZvaWQgMCA9PT0gcm93ID8gcm93ID0gbGVuZ3RoIDogMCA+IHJvdyA/IHJvdyA9IDAgOiByb3cgPj0gbGVuZ3RoICYmIChyb3cgPSBsZW5ndGggLSAxLCBjb2x1bW4gPSB2b2lkIDApO1xuICAgICAgdmFyIGxpbmUgPSB0aGlzLmdldExpbmUocm93KTtcbiAgICAgIHJldHVybiB2b2lkIDAgPT0gY29sdW1uICYmIChjb2x1bW4gPSBsaW5lLmxlbmd0aCksIGNvbHVtbiA9IE1hdGgubWluKE1hdGgubWF4KGNvbHVtbiwgMCksIGxpbmUubGVuZ3RoKSwge1xuICAgICAgICByb3c6IHJvdyxcbiAgICAgICAgY29sdW1uOiBjb2x1bW5cbiAgICAgIH1cbiAgICB9LCB0aGlzLmNsb25lUG9zID0gZnVuY3Rpb24ocG9zKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICByb3c6IHBvcy5yb3csXG4gICAgICAgIGNvbHVtbjogcG9zLmNvbHVtblxuICAgICAgfVxuICAgIH0sIHRoaXMucG9zID0gZnVuY3Rpb24ocm93LCBjb2x1bW4pIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHJvdzogcm93LFxuICAgICAgICBjb2x1bW46IGNvbHVtblxuICAgICAgfVxuICAgIH0sIHRoaXMuJGNsaXBQb3NpdGlvbiA9IGZ1bmN0aW9uKHBvc2l0aW9uKSB7XG4gICAgICB2YXIgbGVuZ3RoID0gdGhpcy5nZXRMZW5ndGgoKTtcbiAgICAgIHJldHVybiBwb3NpdGlvbi5yb3cgPj0gbGVuZ3RoID8gKHBvc2l0aW9uLnJvdyA9IE1hdGgubWF4KDAsIGxlbmd0aCAtIDEpLCBwb3NpdGlvbi5jb2x1bW4gPSB0aGlzLmdldExpbmUobGVuZ3RoIC0gMSkubGVuZ3RoKSA6IChwb3NpdGlvbi5yb3cgPSBNYXRoLm1heCgwLCBwb3NpdGlvbi5yb3cpLCBwb3NpdGlvbi5jb2x1bW4gPSBNYXRoLm1pbihNYXRoLm1heChwb3NpdGlvbi5jb2x1bW4sIDApLCB0aGlzLmdldExpbmUocG9zaXRpb24ucm93KS5sZW5ndGgpKSwgcG9zaXRpb25cbiAgICB9LCB0aGlzLmluc2VydEZ1bGxMaW5lcyA9IGZ1bmN0aW9uKHJvdywgbGluZXMpIHtcbiAgICAgIHJvdyA9IE1hdGgubWluKE1hdGgubWF4KHJvdywgMCksIHRoaXMuZ2V0TGVuZ3RoKCkpO1xuICAgICAgdmFyIGNvbHVtbiA9IDA7XG4gICAgICB0aGlzLmdldExlbmd0aCgpID4gcm93ID8gKGxpbmVzID0gbGluZXMuY29uY2F0KFtcIlwiXSksIGNvbHVtbiA9IDApIDogKGxpbmVzID0gW1wiXCJdLmNvbmNhdChsaW5lcyksIHJvdy0tLCBjb2x1bW4gPSB0aGlzLiRsaW5lc1tyb3ddLmxlbmd0aCksIHRoaXMuaW5zZXJ0TWVyZ2VkTGluZXMoe1xuICAgICAgICByb3c6IHJvdyxcbiAgICAgICAgY29sdW1uOiBjb2x1bW5cbiAgICAgIH0sIGxpbmVzKVxuICAgIH0sIHRoaXMuaW5zZXJ0TWVyZ2VkTGluZXMgPSBmdW5jdGlvbihwb3NpdGlvbiwgbGluZXMpIHtcbiAgICAgIHZhciBzdGFydCA9IHRoaXMuY2xpcHBlZFBvcyhwb3NpdGlvbi5yb3csIHBvc2l0aW9uLmNvbHVtbiksXG4gICAgICAgIGVuZCA9IHtcbiAgICAgICAgICByb3c6IHN0YXJ0LnJvdyArIGxpbmVzLmxlbmd0aCAtIDEsXG4gICAgICAgICAgY29sdW1uOiAoMSA9PSBsaW5lcy5sZW5ndGggPyBzdGFydC5jb2x1bW4gOiAwKSArIGxpbmVzW2xpbmVzLmxlbmd0aCAtIDFdLmxlbmd0aFxuICAgICAgICB9O1xuICAgICAgcmV0dXJuIHRoaXMuYXBwbHlEZWx0YSh7XG4gICAgICAgIHN0YXJ0OiBzdGFydCxcbiAgICAgICAgZW5kOiBlbmQsXG4gICAgICAgIGFjdGlvbjogXCJpbnNlcnRcIixcbiAgICAgICAgbGluZXM6IGxpbmVzXG4gICAgICB9KSwgdGhpcy5jbG9uZVBvcyhlbmQpXG4gICAgfSwgdGhpcy5yZW1vdmUgPSBmdW5jdGlvbihyYW5nZSkge1xuICAgICAgdmFyIHN0YXJ0ID0gdGhpcy5jbGlwcGVkUG9zKHJhbmdlLnN0YXJ0LnJvdywgcmFuZ2Uuc3RhcnQuY29sdW1uKSxcbiAgICAgICAgZW5kID0gdGhpcy5jbGlwcGVkUG9zKHJhbmdlLmVuZC5yb3csIHJhbmdlLmVuZC5jb2x1bW4pO1xuICAgICAgcmV0dXJuIHRoaXMuYXBwbHlEZWx0YSh7XG4gICAgICAgIHN0YXJ0OiBzdGFydCxcbiAgICAgICAgZW5kOiBlbmQsXG4gICAgICAgIGFjdGlvbjogXCJyZW1vdmVcIixcbiAgICAgICAgbGluZXM6IHRoaXMuZ2V0TGluZXNGb3JSYW5nZSh7XG4gICAgICAgICAgc3RhcnQ6IHN0YXJ0LFxuICAgICAgICAgIGVuZDogZW5kXG4gICAgICAgIH0pXG4gICAgICB9KSwgdGhpcy5jbG9uZVBvcyhzdGFydClcbiAgICB9LCB0aGlzLnJlbW92ZUluTGluZSA9IGZ1bmN0aW9uKHJvdywgc3RhcnRDb2x1bW4sIGVuZENvbHVtbikge1xuICAgICAgdmFyIHN0YXJ0ID0gdGhpcy5jbGlwcGVkUG9zKHJvdywgc3RhcnRDb2x1bW4pLFxuICAgICAgICBlbmQgPSB0aGlzLmNsaXBwZWRQb3Mocm93LCBlbmRDb2x1bW4pO1xuICAgICAgcmV0dXJuIHRoaXMuYXBwbHlEZWx0YSh7XG4gICAgICAgIHN0YXJ0OiBzdGFydCxcbiAgICAgICAgZW5kOiBlbmQsXG4gICAgICAgIGFjdGlvbjogXCJyZW1vdmVcIixcbiAgICAgICAgbGluZXM6IHRoaXMuZ2V0TGluZXNGb3JSYW5nZSh7XG4gICAgICAgICAgc3RhcnQ6IHN0YXJ0LFxuICAgICAgICAgIGVuZDogZW5kXG4gICAgICAgIH0pXG4gICAgICB9LCAhMCksIHRoaXMuY2xvbmVQb3Moc3RhcnQpXG4gICAgfSwgdGhpcy5yZW1vdmVGdWxsTGluZXMgPSBmdW5jdGlvbihmaXJzdFJvdywgbGFzdFJvdykge1xuICAgICAgZmlyc3RSb3cgPSBNYXRoLm1pbihNYXRoLm1heCgwLCBmaXJzdFJvdyksIHRoaXMuZ2V0TGVuZ3RoKCkgLSAxKSwgbGFzdFJvdyA9IE1hdGgubWluKE1hdGgubWF4KDAsIGxhc3RSb3cpLCB0aGlzLmdldExlbmd0aCgpIC0gMSk7XG4gICAgICB2YXIgZGVsZXRlRmlyc3ROZXdMaW5lID0gbGFzdFJvdyA9PSB0aGlzLmdldExlbmd0aCgpIC0gMSAmJiBmaXJzdFJvdyA+IDAsXG4gICAgICAgIGRlbGV0ZUxhc3ROZXdMaW5lID0gdGhpcy5nZXRMZW5ndGgoKSAtIDEgPiBsYXN0Um93LFxuICAgICAgICBzdGFydFJvdyA9IGRlbGV0ZUZpcnN0TmV3TGluZSA/IGZpcnN0Um93IC0gMSA6IGZpcnN0Um93LFxuICAgICAgICBzdGFydENvbCA9IGRlbGV0ZUZpcnN0TmV3TGluZSA/IHRoaXMuZ2V0TGluZShzdGFydFJvdykubGVuZ3RoIDogMCxcbiAgICAgICAgZW5kUm93ID0gZGVsZXRlTGFzdE5ld0xpbmUgPyBsYXN0Um93ICsgMSA6IGxhc3RSb3csXG4gICAgICAgIGVuZENvbCA9IGRlbGV0ZUxhc3ROZXdMaW5lID8gMCA6IHRoaXMuZ2V0TGluZShlbmRSb3cpLmxlbmd0aCxcbiAgICAgICAgcmFuZ2UgPSBuZXcgUmFuZ2Uoc3RhcnRSb3csIHN0YXJ0Q29sLCBlbmRSb3csIGVuZENvbCksXG4gICAgICAgIGRlbGV0ZWRMaW5lcyA9IHRoaXMuJGxpbmVzLnNsaWNlKGZpcnN0Um93LCBsYXN0Um93ICsgMSk7XG4gICAgICByZXR1cm4gdGhpcy5hcHBseURlbHRhKHtcbiAgICAgICAgc3RhcnQ6IHJhbmdlLnN0YXJ0LFxuICAgICAgICBlbmQ6IHJhbmdlLmVuZCxcbiAgICAgICAgYWN0aW9uOiBcInJlbW92ZVwiLFxuICAgICAgICBsaW5lczogdGhpcy5nZXRMaW5lc0ZvclJhbmdlKHJhbmdlKVxuICAgICAgfSksIGRlbGV0ZWRMaW5lc1xuICAgIH0sIHRoaXMucmVtb3ZlTmV3TGluZSA9IGZ1bmN0aW9uKHJvdykge1xuICAgICAgdGhpcy5nZXRMZW5ndGgoKSAtIDEgPiByb3cgJiYgcm93ID49IDAgJiYgdGhpcy5hcHBseURlbHRhKHtcbiAgICAgICAgc3RhcnQ6IHRoaXMucG9zKHJvdywgdGhpcy5nZXRMaW5lKHJvdykubGVuZ3RoKSxcbiAgICAgICAgZW5kOiB0aGlzLnBvcyhyb3cgKyAxLCAwKSxcbiAgICAgICAgYWN0aW9uOiBcInJlbW92ZVwiLFxuICAgICAgICBsaW5lczogW1wiXCIsIFwiXCJdXG4gICAgICB9KVxuICAgIH0sIHRoaXMucmVwbGFjZSA9IGZ1bmN0aW9uKHJhbmdlLCB0ZXh0KSB7XG4gICAgICBpZiAocmFuZ2UgaW5zdGFuY2VvZiBSYW5nZSB8fCAocmFuZ2UgPSBSYW5nZS5mcm9tUG9pbnRzKHJhbmdlLnN0YXJ0LCByYW5nZS5lbmQpKSwgMCA9PT0gdGV4dC5sZW5ndGggJiYgcmFuZ2UuaXNFbXB0eSgpKSByZXR1cm4gcmFuZ2Uuc3RhcnQ7XG4gICAgICBpZiAodGV4dCA9PSB0aGlzLmdldFRleHRSYW5nZShyYW5nZSkpIHJldHVybiByYW5nZS5lbmQ7XG4gICAgICB0aGlzLnJlbW92ZShyYW5nZSk7XG4gICAgICB2YXIgZW5kO1xuICAgICAgcmV0dXJuIGVuZCA9IHRleHQgPyB0aGlzLmluc2VydChyYW5nZS5zdGFydCwgdGV4dCkgOiByYW5nZS5zdGFydFxuICAgIH0sIHRoaXMuYXBwbHlEZWx0YXMgPSBmdW5jdGlvbihkZWx0YXMpIHtcbiAgICAgIGZvciAodmFyIGkgPSAwOyBkZWx0YXMubGVuZ3RoID4gaTsgaSsrKSB0aGlzLmFwcGx5RGVsdGEoZGVsdGFzW2ldKVxuICAgIH0sIHRoaXMucmV2ZXJ0RGVsdGFzID0gZnVuY3Rpb24oZGVsdGFzKSB7XG4gICAgICBmb3IgKHZhciBpID0gZGVsdGFzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB0aGlzLnJldmVydERlbHRhKGRlbHRhc1tpXSlcbiAgICB9LCB0aGlzLmFwcGx5RGVsdGEgPSBmdW5jdGlvbihkZWx0YSwgZG9Ob3RWYWxpZGF0ZSkge1xuICAgICAgdmFyIGlzSW5zZXJ0ID0gXCJpbnNlcnRcIiA9PSBkZWx0YS5hY3Rpb247XG4gICAgICAoaXNJbnNlcnQgPyAxID49IGRlbHRhLmxpbmVzLmxlbmd0aCAmJiAhZGVsdGEubGluZXNbMF0gOiAhUmFuZ2UuY29tcGFyZVBvaW50cyhkZWx0YS5zdGFydCwgZGVsdGEuZW5kKSkgfHwgKGlzSW5zZXJ0ICYmIGRlbHRhLmxpbmVzLmxlbmd0aCA+IDJlNCAmJiB0aGlzLiRzcGxpdEFuZGFwcGx5TGFyZ2VEZWx0YShkZWx0YSwgMmU0KSwgYXBwbHlEZWx0YSh0aGlzLiRsaW5lcywgZGVsdGEsIGRvTm90VmFsaWRhdGUpLCB0aGlzLl9zaWduYWwoXCJjaGFuZ2VcIiwgZGVsdGEpKVxuICAgIH0sIHRoaXMuJHNwbGl0QW5kYXBwbHlMYXJnZURlbHRhID0gZnVuY3Rpb24oZGVsdGEsIE1BWCkge1xuICAgICAgZm9yICh2YXIgbGluZXMgPSBkZWx0YS5saW5lcywgbCA9IGxpbmVzLmxlbmd0aCwgcm93ID0gZGVsdGEuc3RhcnQucm93LCBjb2x1bW4gPSBkZWx0YS5zdGFydC5jb2x1bW4sIGZyb20gPSAwLCB0byA9IDA7Oykge1xuICAgICAgICBmcm9tID0gdG8sIHRvICs9IE1BWCAtIDE7XG4gICAgICAgIHZhciBjaHVuayA9IGxpbmVzLnNsaWNlKGZyb20sIHRvKTtcbiAgICAgICAgaWYgKHRvID4gbCkge1xuICAgICAgICAgIGRlbHRhLmxpbmVzID0gY2h1bmssIGRlbHRhLnN0YXJ0LnJvdyA9IHJvdyArIGZyb20sIGRlbHRhLnN0YXJ0LmNvbHVtbiA9IGNvbHVtbjtcbiAgICAgICAgICBicmVha1xuICAgICAgICB9XG4gICAgICAgIGNodW5rLnB1c2goXCJcIiksIHRoaXMuYXBwbHlEZWx0YSh7XG4gICAgICAgICAgc3RhcnQ6IHRoaXMucG9zKHJvdyArIGZyb20sIGNvbHVtbiksXG4gICAgICAgICAgZW5kOiB0aGlzLnBvcyhyb3cgKyB0bywgY29sdW1uID0gMCksXG4gICAgICAgICAgYWN0aW9uOiBkZWx0YS5hY3Rpb24sXG4gICAgICAgICAgbGluZXM6IGNodW5rXG4gICAgICAgIH0sICEwKVxuICAgICAgfVxuICAgIH0sIHRoaXMucmV2ZXJ0RGVsdGEgPSBmdW5jdGlvbihkZWx0YSkge1xuICAgICAgdGhpcy5hcHBseURlbHRhKHtcbiAgICAgICAgc3RhcnQ6IHRoaXMuY2xvbmVQb3MoZGVsdGEuc3RhcnQpLFxuICAgICAgICBlbmQ6IHRoaXMuY2xvbmVQb3MoZGVsdGEuZW5kKSxcbiAgICAgICAgYWN0aW9uOiBcImluc2VydFwiID09IGRlbHRhLmFjdGlvbiA/IFwicmVtb3ZlXCIgOiBcImluc2VydFwiLFxuICAgICAgICBsaW5lczogZGVsdGEubGluZXMuc2xpY2UoKVxuICAgICAgfSlcbiAgICB9LCB0aGlzLmluZGV4VG9Qb3NpdGlvbiA9IGZ1bmN0aW9uKGluZGV4LCBzdGFydFJvdykge1xuICAgICAgZm9yICh2YXIgbGluZXMgPSB0aGlzLiRsaW5lcyB8fCB0aGlzLmdldEFsbExpbmVzKCksIG5ld2xpbmVMZW5ndGggPSB0aGlzLmdldE5ld0xpbmVDaGFyYWN0ZXIoKS5sZW5ndGgsIGkgPSBzdGFydFJvdyB8fCAwLCBsID0gbGluZXMubGVuZ3RoOyBsID4gaTsgaSsrKVxuICAgICAgICBpZiAoaW5kZXggLT0gbGluZXNbaV0ubGVuZ3RoICsgbmV3bGluZUxlbmd0aCwgMCA+IGluZGV4KSByZXR1cm4ge1xuICAgICAgICAgIHJvdzogaSxcbiAgICAgICAgICBjb2x1bW46IGluZGV4ICsgbGluZXNbaV0ubGVuZ3RoICsgbmV3bGluZUxlbmd0aFxuICAgICAgICB9O1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgcm93OiBsIC0gMSxcbiAgICAgICAgY29sdW1uOiBsaW5lc1tsIC0gMV0ubGVuZ3RoXG4gICAgICB9XG4gICAgfSwgdGhpcy5wb3NpdGlvblRvSW5kZXggPSBmdW5jdGlvbihwb3MsIHN0YXJ0Um93KSB7XG4gICAgICBmb3IgKHZhciBsaW5lcyA9IHRoaXMuJGxpbmVzIHx8IHRoaXMuZ2V0QWxsTGluZXMoKSwgbmV3bGluZUxlbmd0aCA9IHRoaXMuZ2V0TmV3TGluZUNoYXJhY3RlcigpLmxlbmd0aCwgaW5kZXggPSAwLCByb3cgPSBNYXRoLm1pbihwb3Mucm93LCBsaW5lcy5sZW5ndGgpLCBpID0gc3RhcnRSb3cgfHwgMDsgcm93ID4gaTsgKytpKSBpbmRleCArPSBsaW5lc1tpXS5sZW5ndGggKyBuZXdsaW5lTGVuZ3RoO1xuICAgICAgcmV0dXJuIGluZGV4ICsgcG9zLmNvbHVtblxuICAgIH1cbiAgfSkuY2FsbChEb2N1bWVudC5wcm90b3R5cGUpLCBleHBvcnRzLkRvY3VtZW50ID0gRG9jdW1lbnRcbn0pLCBhY2UuZGVmaW5lKFwiYWNlL2xpYi9sYW5nXCIsIFtcInJlcXVpcmVcIiwgXCJleHBvcnRzXCIsIFwibW9kdWxlXCJdLCBmdW5jdGlvbihhY2VxdWlyZSwgZXhwb3J0cykge1xuICBcInVzZSBzdHJpY3RcIjtcbiAgZXhwb3J0cy5sYXN0ID0gZnVuY3Rpb24oYSkge1xuICAgIHJldHVybiBhW2EubGVuZ3RoIC0gMV1cbiAgfSwgZXhwb3J0cy5zdHJpbmdSZXZlcnNlID0gZnVuY3Rpb24oc3RyaW5nKSB7XG4gICAgcmV0dXJuIHN0cmluZy5zcGxpdChcIlwiKS5yZXZlcnNlKCkuam9pbihcIlwiKVxuICB9LCBleHBvcnRzLnN0cmluZ1JlcGVhdCA9IGZ1bmN0aW9uKHN0cmluZywgY291bnQpIHtcbiAgICBmb3IgKHZhciByZXN1bHQgPSBcIlwiOyBjb3VudCA+IDA7KSAxICYgY291bnQgJiYgKHJlc3VsdCArPSBzdHJpbmcpLCAoY291bnQgPj49IDEpICYmIChzdHJpbmcgKz0gc3RyaW5nKTtcbiAgICByZXR1cm4gcmVzdWx0XG4gIH07XG4gIHZhciB0cmltQmVnaW5SZWdleHAgPSAvXlxcc1xccyovLFxuICAgIHRyaW1FbmRSZWdleHAgPSAvXFxzXFxzKiQvO1xuICBleHBvcnRzLnN0cmluZ1RyaW1MZWZ0ID0gZnVuY3Rpb24oc3RyaW5nKSB7XG4gICAgcmV0dXJuIHN0cmluZy5yZXBsYWNlKHRyaW1CZWdpblJlZ2V4cCwgXCJcIilcbiAgfSwgZXhwb3J0cy5zdHJpbmdUcmltUmlnaHQgPSBmdW5jdGlvbihzdHJpbmcpIHtcbiAgICByZXR1cm4gc3RyaW5nLnJlcGxhY2UodHJpbUVuZFJlZ2V4cCwgXCJcIilcbiAgfSwgZXhwb3J0cy5jb3B5T2JqZWN0ID0gZnVuY3Rpb24ob2JqKSB7XG4gICAgdmFyIGNvcHkgPSB7fTtcbiAgICBmb3IgKHZhciBrZXkgaW4gb2JqKSBjb3B5W2tleV0gPSBvYmpba2V5XTtcbiAgICByZXR1cm4gY29weVxuICB9LCBleHBvcnRzLmNvcHlBcnJheSA9IGZ1bmN0aW9uKGFycmF5KSB7XG4gICAgZm9yICh2YXIgY29weSA9IFtdLCBpID0gMCwgbCA9IGFycmF5Lmxlbmd0aDsgbCA+IGk7IGkrKykgY29weVtpXSA9IGFycmF5W2ldICYmIFwib2JqZWN0XCIgPT0gdHlwZW9mIGFycmF5W2ldID8gdGhpcy5jb3B5T2JqZWN0KGFycmF5W2ldKSA6IGFycmF5W2ldO1xuICAgIHJldHVybiBjb3B5XG4gIH0sIGV4cG9ydHMuZGVlcENvcHkgPSBmdW5jdGlvbiBkZWVwQ29weShvYmopIHtcbiAgICBpZiAoXCJvYmplY3RcIiAhPSB0eXBlb2Ygb2JqIHx8ICFvYmopIHJldHVybiBvYmo7XG4gICAgdmFyIGNvcHk7XG4gICAgaWYgKEFycmF5LmlzQXJyYXkob2JqKSkge1xuICAgICAgY29weSA9IFtdO1xuICAgICAgZm9yICh2YXIga2V5ID0gMDsgb2JqLmxlbmd0aCA+IGtleTsga2V5KyspIGNvcHlba2V5XSA9IGRlZXBDb3B5KG9ialtrZXldKTtcbiAgICAgIHJldHVybiBjb3B5XG4gICAgfVxuICAgIGlmIChcIltvYmplY3QgT2JqZWN0XVwiICE9PSBPYmplY3QucHJvdG90eXBlLnRvU3RyaW5nLmNhbGwob2JqKSkgcmV0dXJuIG9iajtcbiAgICBjb3B5ID0ge307XG4gICAgZm9yICh2YXIga2V5IGluIG9iaikgY29weVtrZXldID0gZGVlcENvcHkob2JqW2tleV0pO1xuICAgIHJldHVybiBjb3B5XG4gIH0sIGV4cG9ydHMuYXJyYXlUb01hcCA9IGZ1bmN0aW9uKGFycikge1xuICAgIGZvciAodmFyIG1hcCA9IHt9LCBpID0gMDsgYXJyLmxlbmd0aCA+IGk7IGkrKykgbWFwW2FycltpXV0gPSAxO1xuICAgIHJldHVybiBtYXBcbiAgfSwgZXhwb3J0cy5jcmVhdGVNYXAgPSBmdW5jdGlvbihwcm9wcykge1xuICAgIHZhciBtYXAgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuICAgIGZvciAodmFyIGkgaW4gcHJvcHMpIG1hcFtpXSA9IHByb3BzW2ldO1xuICAgIHJldHVybiBtYXBcbiAgfSwgZXhwb3J0cy5hcnJheVJlbW92ZSA9IGZ1bmN0aW9uKGFycmF5LCB2YWx1ZSkge1xuICAgIGZvciAodmFyIGkgPSAwOyBhcnJheS5sZW5ndGggPj0gaTsgaSsrKSB2YWx1ZSA9PT0gYXJyYXlbaV0gJiYgYXJyYXkuc3BsaWNlKGksIDEpXG4gIH0sIGV4cG9ydHMuZXNjYXBlUmVnRXhwID0gZnVuY3Rpb24oc3RyKSB7XG4gICAgcmV0dXJuIHN0ci5yZXBsYWNlKC8oWy4qKz9eJHt9KCl8W1xcXVxcL1xcXFxdKS9nLCBcIlxcXFwkMVwiKVxuICB9LCBleHBvcnRzLmVzY2FwZUhUTUwgPSBmdW5jdGlvbihzdHIpIHtcbiAgICByZXR1cm4gc3RyLnJlcGxhY2UoLyYvZywgXCImIzM4O1wiKS5yZXBsYWNlKC9cIi9nLCBcIiYjMzQ7XCIpLnJlcGxhY2UoLycvZywgXCImIzM5O1wiKS5yZXBsYWNlKC88L2csIFwiJiM2MDtcIilcbiAgfSwgZXhwb3J0cy5nZXRNYXRjaE9mZnNldHMgPSBmdW5jdGlvbihzdHJpbmcsIHJlZ0V4cCkge1xuICAgIHZhciBtYXRjaGVzID0gW107XG4gICAgcmV0dXJuIHN0cmluZy5yZXBsYWNlKHJlZ0V4cCwgZnVuY3Rpb24oc3RyKSB7XG4gICAgICBtYXRjaGVzLnB1c2goe1xuICAgICAgICBvZmZzZXQ6IGFyZ3VtZW50c1thcmd1bWVudHMubGVuZ3RoIC0gMl0sXG4gICAgICAgIGxlbmd0aDogc3RyLmxlbmd0aFxuICAgICAgfSlcbiAgICB9KSwgbWF0Y2hlc1xuICB9LCBleHBvcnRzLmRlZmVycmVkQ2FsbCA9IGZ1bmN0aW9uKGZjbikge1xuICAgIHZhciB0aW1lciA9IG51bGwsXG4gICAgICBjYWxsYmFjayA9IGZ1bmN0aW9uKCkge1xuICAgICAgICB0aW1lciA9IG51bGwsIGZjbigpXG4gICAgICB9LFxuICAgICAgZGVmZXJyZWQgPSBmdW5jdGlvbih0aW1lb3V0KSB7XG4gICAgICAgIHJldHVybiBkZWZlcnJlZC5jYW5jZWwoKSwgdGltZXIgPSBzZXRUaW1lb3V0KGNhbGxiYWNrLCB0aW1lb3V0IHx8IDApLCBkZWZlcnJlZFxuICAgICAgfTtcbiAgICByZXR1cm4gZGVmZXJyZWQuc2NoZWR1bGUgPSBkZWZlcnJlZCwgZGVmZXJyZWQuY2FsbCA9IGZ1bmN0aW9uKCkge1xuICAgICAgcmV0dXJuIHRoaXMuY2FuY2VsKCksIGZjbigpLCBkZWZlcnJlZFxuICAgIH0sIGRlZmVycmVkLmNhbmNlbCA9IGZ1bmN0aW9uKCkge1xuICAgICAgcmV0dXJuIGNsZWFyVGltZW91dCh0aW1lciksIHRpbWVyID0gbnVsbCwgZGVmZXJyZWRcbiAgICB9LCBkZWZlcnJlZC5pc1BlbmRpbmcgPSBmdW5jdGlvbigpIHtcbiAgICAgIHJldHVybiB0aW1lclxuICAgIH0sIGRlZmVycmVkXG4gIH0sIGV4cG9ydHMuZGVsYXllZENhbGwgPSBmdW5jdGlvbihmY24sIGRlZmF1bHRUaW1lb3V0KSB7XG4gICAgdmFyIHRpbWVyID0gbnVsbCxcbiAgICAgIGNhbGxiYWNrID0gZnVuY3Rpb24oKSB7XG4gICAgICAgIHRpbWVyID0gbnVsbCwgZmNuKClcbiAgICAgIH0sXG4gICAgICBfc2VsZiA9IGZ1bmN0aW9uKHRpbWVvdXQpIHtcbiAgICAgICAgbnVsbCA9PSB0aW1lciAmJiAodGltZXIgPSBzZXRUaW1lb3V0KGNhbGxiYWNrLCB0aW1lb3V0IHx8IGRlZmF1bHRUaW1lb3V0KSlcbiAgICAgIH07XG4gICAgcmV0dXJuIF9zZWxmLmRlbGF5ID0gZnVuY3Rpb24odGltZW91dCkge1xuICAgICAgdGltZXIgJiYgY2xlYXJUaW1lb3V0KHRpbWVyKSwgdGltZXIgPSBzZXRUaW1lb3V0KGNhbGxiYWNrLCB0aW1lb3V0IHx8IGRlZmF1bHRUaW1lb3V0KVxuICAgIH0sIF9zZWxmLnNjaGVkdWxlID0gX3NlbGYsIF9zZWxmLmNhbGwgPSBmdW5jdGlvbigpIHtcbiAgICAgIHRoaXMuY2FuY2VsKCksIGZjbigpXG4gICAgfSwgX3NlbGYuY2FuY2VsID0gZnVuY3Rpb24oKSB7XG4gICAgICB0aW1lciAmJiBjbGVhclRpbWVvdXQodGltZXIpLCB0aW1lciA9IG51bGxcbiAgICB9LCBfc2VsZi5pc1BlbmRpbmcgPSBmdW5jdGlvbigpIHtcbiAgICAgIHJldHVybiB0aW1lclxuICAgIH0sIF9zZWxmXG4gIH1cbn0pLCBhY2UuZGVmaW5lKFwiYWNlL3dvcmtlci9taXJyb3JcIiwgW1wicmVxdWlyZVwiLCBcImV4cG9ydHNcIiwgXCJtb2R1bGVcIiwgXCJhY2UvcmFuZ2VcIiwgXCJhY2UvZG9jdW1lbnRcIiwgXCJhY2UvbGliL2xhbmdcIl0sIGZ1bmN0aW9uKGFjZXF1aXJlLCBleHBvcnRzKSB7XG4gIFwidXNlIHN0cmljdFwiO1xuICBhY2VxdWlyZShcIi4uL3JhbmdlXCIpLlJhbmdlO1xuICB2YXIgRG9jdW1lbnQgPSBhY2VxdWlyZShcIi4uL2RvY3VtZW50XCIpLkRvY3VtZW50LFxuICAgIGxhbmcgPSBhY2VxdWlyZShcIi4uL2xpYi9sYW5nXCIpLFxuICAgIE1pcnJvciA9IGV4cG9ydHMuTWlycm9yID0gZnVuY3Rpb24oc2VuZGVyKSB7XG4gICAgICB0aGlzLnNlbmRlciA9IHNlbmRlcjtcbiAgICAgIHZhciBkb2MgPSB0aGlzLmRvYyA9IG5ldyBEb2N1bWVudChcIlwiKSxcbiAgICAgICAgZGVmZXJyZWRVcGRhdGUgPSB0aGlzLmRlZmVycmVkVXBkYXRlID0gbGFuZy5kZWxheWVkQ2FsbCh0aGlzLm9uVXBkYXRlLmJpbmQodGhpcykpLFxuICAgICAgICBfc2VsZiA9IHRoaXM7XG4gICAgICBzZW5kZXIub24oXCJjaGFuZ2VcIiwgZnVuY3Rpb24oZSkge1xuICAgICAgICB2YXIgZGF0YSA9IGUuZGF0YTtcbiAgICAgICAgaWYgKGRhdGFbMF0uc3RhcnQpIGRvYy5hcHBseURlbHRhcyhkYXRhKTtcbiAgICAgICAgZWxzZVxuICAgICAgICAgIGZvciAodmFyIGkgPSAwOyBkYXRhLmxlbmd0aCA+IGk7IGkgKz0gMikge1xuICAgICAgICAgICAgaWYgKEFycmF5LmlzQXJyYXkoZGF0YVtpICsgMV0pKSB2YXIgZCA9IHtcbiAgICAgICAgICAgICAgYWN0aW9uOiBcImluc2VydFwiLFxuICAgICAgICAgICAgICBzdGFydDogZGF0YVtpXSxcbiAgICAgICAgICAgICAgbGluZXM6IGRhdGFbaSArIDFdXG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgZWxzZSB2YXIgZCA9IHtcbiAgICAgICAgICAgICAgYWN0aW9uOiBcInJlbW92ZVwiLFxuICAgICAgICAgICAgICBzdGFydDogZGF0YVtpXSxcbiAgICAgICAgICAgICAgZW5kOiBkYXRhW2kgKyAxXVxuICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIGRvYy5hcHBseURlbHRhKGQsICEwKVxuICAgICAgICAgIH1cbiAgICAgICAgcmV0dXJuIF9zZWxmLiR0aW1lb3V0ID8gZGVmZXJyZWRVcGRhdGUuc2NoZWR1bGUoX3NlbGYuJHRpbWVvdXQpIDogKF9zZWxmLm9uVXBkYXRlKCksIHZvaWQgMClcbiAgICAgIH0pXG4gICAgfTtcbiAgKGZ1bmN0aW9uKCkge1xuICAgIHRoaXMuJHRpbWVvdXQgPSA1MDAsIHRoaXMuc2V0VGltZW91dCA9IGZ1bmN0aW9uKHRpbWVvdXQpIHtcbiAgICAgIHRoaXMuJHRpbWVvdXQgPSB0aW1lb3V0XG4gICAgfSwgdGhpcy5zZXRWYWx1ZSA9IGZ1bmN0aW9uKHZhbHVlKSB7XG4gICAgICB0aGlzLmRvYy5zZXRWYWx1ZSh2YWx1ZSksIHRoaXMuZGVmZXJyZWRVcGRhdGUuc2NoZWR1bGUodGhpcy4kdGltZW91dClcbiAgICB9LCB0aGlzLmdldFZhbHVlID0gZnVuY3Rpb24oY2FsbGJhY2tJZCkge1xuICAgICAgdGhpcy5zZW5kZXIuY2FsbGJhY2sodGhpcy5kb2MuZ2V0VmFsdWUoKSwgY2FsbGJhY2tJZClcbiAgICB9LCB0aGlzLm9uVXBkYXRlID0gZnVuY3Rpb24oKSB7fSwgdGhpcy5pc1BlbmRpbmcgPSBmdW5jdGlvbigpIHtcbiAgICAgIHJldHVybiB0aGlzLmRlZmVycmVkVXBkYXRlLmlzUGVuZGluZygpXG4gICAgfVxuICB9KS5jYWxsKE1pcnJvci5wcm90b3R5cGUpXG59KSwgYWNlLmRlZmluZShcImFjZS9tb2RlL2pzb24vanNvbl9wYXJzZVwiLCBbXCJyZXF1aXJlXCIsIFwiZXhwb3J0c1wiLCBcIm1vZHVsZVwiXSwgZnVuY3Rpb24oKSB7XG4gIFwidXNlIHN0cmljdFwiO1xuICB2YXIgYXQsIGNoLCB0ZXh0LCB2YWx1ZSwgZXNjYXBlZSA9IHtcbiAgICAgICdcIic6ICdcIicsXG4gICAgICBcIlxcXFxcIjogXCJcXFxcXCIsXG4gICAgICBcIi9cIjogXCIvXCIsXG4gICAgICBiOiBcIlxcYlwiLFxuICAgICAgZjogXCJcXGZcIixcbiAgICAgIG46IFwiXFxuXCIsXG4gICAgICByOiBcIlxcclwiLFxuICAgICAgdDogXCJcdFwiXG4gICAgfSxcbiAgICBlcnJvciA9IGZ1bmN0aW9uKG0pIHtcbiAgICAgIHRocm93IHtcbiAgICAgICAgbmFtZTogXCJTeW50YXhFcnJvclwiLFxuICAgICAgICBtZXNzYWdlOiBtLFxuICAgICAgICBhdDogYXQsXG4gICAgICAgIHRleHQ6IHRleHRcbiAgICAgIH1cbiAgICB9LFxuICAgIHJlc2V0ID0gZnVuY3Rpb24gKG5ld0F0KSB7XG4gICAgICBjaCA9IHRleHQuY2hhckF0KG5ld0F0KTtcbiAgICAgIGF0ID0gbmV3QXQgKyAxO1xuICAgIH0sXG4gICAgbmV4dCA9IGZ1bmN0aW9uKGMpIHtcbiAgICAgIHJldHVybiBjICYmIGMgIT09IGNoICYmIGVycm9yKFwiRXhwZWN0ZWQgJ1wiICsgYyArIFwiJyBpbnN0ZWFkIG9mICdcIiArIGNoICsgXCInXCIpLCBjaCA9IHRleHQuY2hhckF0KGF0KSwgYXQgKz0gMSwgY2hcbiAgICB9LFxuICAgIG5leHRVcFRvID0gZnVuY3Rpb24gKHVwVG8sIGVycm9yTWVzc2FnZSkge1xuICAgICAgbGV0IGN1cnJlbnRBdCA9IGF0LFxuICAgICAgICBpID0gdGV4dC5pbmRleE9mKHVwVG8sIGN1cnJlbnRBdCk7XG4gICAgICBpZiAoaSA8IDApIHtcbiAgICAgICAgZXJyb3IoZXJyb3JNZXNzYWdlIHx8ICdFeHBlY3RlZCBcXCcnICsgdXBUbyArICdcXCcnKTtcbiAgICAgIH1cbiAgICAgIHJlc2V0KGkgKyB1cFRvLmxlbmd0aCk7XG4gICAgICByZXR1cm4gdGV4dC5zdWJzdHJpbmcoY3VycmVudEF0LCBpKTtcbiAgICB9LFxuICAgIHBlZWsgPSBmdW5jdGlvbiAoYykge1xuICAgICAgcmV0dXJuIHRleHQuc3Vic3RyKGF0LCBjLmxlbmd0aCkgPT09IGM7IC8vIG5vY29tbWl0IC0gZG91YmxlIGNoZWNrXG4gICAgfSxcbiAgICBudW1iZXIgPSBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBudW1iZXIsIHN0cmluZyA9IFwiXCI7XG4gICAgICBmb3IgKFwiLVwiID09PSBjaCAmJiAoc3RyaW5nID0gXCItXCIsIG5leHQoXCItXCIpKTsgY2ggPj0gXCIwXCIgJiYgXCI5XCIgPj0gY2g7KSBzdHJpbmcgKz0gY2gsIG5leHQoKTtcbiAgICAgIGlmIChcIi5cIiA9PT0gY2gpXG4gICAgICAgIGZvciAoc3RyaW5nICs9IFwiLlwiOyBuZXh0KCkgJiYgY2ggPj0gXCIwXCIgJiYgXCI5XCIgPj0gY2g7KSBzdHJpbmcgKz0gY2g7XG4gICAgICBpZiAoXCJlXCIgPT09IGNoIHx8IFwiRVwiID09PSBjaClcbiAgICAgICAgZm9yIChzdHJpbmcgKz0gY2gsIG5leHQoKSwgKFwiLVwiID09PSBjaCB8fCBcIitcIiA9PT0gY2gpICYmIChzdHJpbmcgKz0gY2gsIG5leHQoKSk7IGNoID49IFwiMFwiICYmIFwiOVwiID49IGNoOykgc3RyaW5nICs9IGNoLCBuZXh0KCk7XG4gICAgICByZXR1cm4gbnVtYmVyID0gK3N0cmluZywgaXNOYU4obnVtYmVyKSA/IChlcnJvcihcIkJhZCBudW1iZXJcIiksIHZvaWQgMCkgOiBudW1iZXJcbiAgICB9LFxuICAgIHN0cmluZyA9IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIGhleCwgaSwgdWZmZmYsIHN0cmluZyA9IFwiXCI7XG4gICAgICBpZiAoJ1wiJyA9PT0gY2gpIHtcbiAgICAgICAgaWYgKHBlZWsoJ1wiXCInKSkge1xuICAgICAgICAgIC8vIGxpdGVyYWxcbiAgICAgICAgICBuZXh0KCdcIicpO1xuICAgICAgICAgIG5leHQoJ1wiJyk7XG4gICAgICAgICAgcmV0dXJuIG5leHRVcFRvKCdcIlwiXCInLCAnZmFpbGVkIHRvIGZpbmQgY2xvc2luZyBcXCdcIlwiXCJcXCcnKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBmb3IgKDsgbmV4dCgpOykge1xuICAgICAgICAgICAgaWYgKCdcIicgPT09IGNoKSByZXR1cm4gbmV4dCgpLCBzdHJpbmc7XG4gICAgICAgICAgICBpZiAoXCJcXFxcXCIgPT09IGNoKVxuICAgICAgICAgICAgICBpZiAobmV4dCgpLCBcInVcIiA9PT0gY2gpIHtcbiAgICAgICAgICAgICAgICBmb3IgKHVmZmZmID0gMCwgaSA9IDA7IDQgPiBpICYmIChoZXggPSBwYXJzZUludChuZXh0KCksIDE2KSwgaXNGaW5pdGUoaGV4KSk7IGkgKz0gMSkgdWZmZmYgPSAxNiAqIHVmZmZmICsgaGV4O1xuICAgICAgICAgICAgICAgIHN0cmluZyArPSBTdHJpbmcuZnJvbUNoYXJDb2RlKHVmZmZmKVxuICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGlmIChcInN0cmluZ1wiICE9IHR5cGVvZiBlc2NhcGVlW2NoXSkgYnJlYWs7XG4gICAgICAgICAgICAgICAgc3RyaW5nICs9IGVzY2FwZWVbY2hdXG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGVsc2Ugc3RyaW5nICs9IGNoXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICBlcnJvcihcIkJhZCBzdHJpbmdcIilcbiAgICB9LFxuICAgIHdoaXRlID0gZnVuY3Rpb24oKSB7XG4gICAgICBmb3IgKDsgY2ggJiYgXCIgXCIgPj0gY2g7KSBuZXh0KClcbiAgICB9LFxuICAgIHdvcmQgPSBmdW5jdGlvbigpIHtcbiAgICAgIHN3aXRjaCAoY2gpIHtcbiAgICAgICAgY2FzZSBcInRcIjpcbiAgICAgICAgICByZXR1cm4gbmV4dChcInRcIiksIG5leHQoXCJyXCIpLCBuZXh0KFwidVwiKSwgbmV4dChcImVcIiksICEwO1xuICAgICAgICBjYXNlIFwiZlwiOlxuICAgICAgICAgIHJldHVybiBuZXh0KFwiZlwiKSwgbmV4dChcImFcIiksIG5leHQoXCJsXCIpLCBuZXh0KFwic1wiKSwgbmV4dChcImVcIiksICExO1xuICAgICAgICBjYXNlIFwiblwiOlxuICAgICAgICAgIHJldHVybiBuZXh0KFwiblwiKSwgbmV4dChcInVcIiksIG5leHQoXCJsXCIpLCBuZXh0KFwibFwiKSwgbnVsbFxuICAgICAgfVxuICAgICAgZXJyb3IoXCJVbmV4cGVjdGVkICdcIiArIGNoICsgXCInXCIpXG4gICAgfSxcbiAgICBhcnJheSA9IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIGFycmF5ID0gW107XG4gICAgICBpZiAoXCJbXCIgPT09IGNoKSB7XG4gICAgICAgIGlmIChuZXh0KFwiW1wiKSwgd2hpdGUoKSwgXCJdXCIgPT09IGNoKSByZXR1cm4gbmV4dChcIl1cIiksIGFycmF5O1xuICAgICAgICBmb3IgKDsgY2g7KSB7XG4gICAgICAgICAgaWYgKGFycmF5LnB1c2godmFsdWUoKSksIHdoaXRlKCksIFwiXVwiID09PSBjaCkgcmV0dXJuIG5leHQoXCJdXCIpLCBhcnJheTtcbiAgICAgICAgICBuZXh0KFwiLFwiKSwgd2hpdGUoKVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICBlcnJvcihcIkJhZCBhcnJheVwiKVxuICAgIH0sXG4gICAgb2JqZWN0ID0gZnVuY3Rpb24oKSB7XG4gICAgICB2YXIga2V5LCBvYmplY3QgPSB7fTtcbiAgICAgIGlmIChcIntcIiA9PT0gY2gpIHtcbiAgICAgICAgaWYgKG5leHQoXCJ7XCIpLCB3aGl0ZSgpLCBcIn1cIiA9PT0gY2gpIHJldHVybiBuZXh0KFwifVwiKSwgb2JqZWN0O1xuICAgICAgICBmb3IgKDsgY2g7KSB7XG4gICAgICAgICAgaWYgKGtleSA9IHN0cmluZygpLCB3aGl0ZSgpLCBuZXh0KFwiOlwiKSwgT2JqZWN0Lmhhc093blByb3BlcnR5LmNhbGwob2JqZWN0LCBrZXkpICYmIGVycm9yKCdEdXBsaWNhdGUga2V5IFwiJyArIGtleSArICdcIicpLCBvYmplY3Rba2V5XSA9IHZhbHVlKCksIHdoaXRlKCksIFwifVwiID09PSBjaCkgcmV0dXJuIG5leHQoXCJ9XCIpLCBvYmplY3Q7XG4gICAgICAgICAgbmV4dChcIixcIiksIHdoaXRlKClcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgZXJyb3IoXCJCYWQgb2JqZWN0XCIpXG4gICAgfTtcbiAgcmV0dXJuIHZhbHVlID0gZnVuY3Rpb24oKSB7XG4gICAgICBzd2l0Y2ggKHdoaXRlKCksIGNoKSB7XG4gICAgICAgIGNhc2UgXCJ7XCI6XG4gICAgICAgICAgcmV0dXJuIG9iamVjdCgpO1xuICAgICAgICBjYXNlIFwiW1wiOlxuICAgICAgICAgIHJldHVybiBhcnJheSgpO1xuICAgICAgICBjYXNlICdcIic6XG4gICAgICAgICAgcmV0dXJuIHN0cmluZygpO1xuICAgICAgICBjYXNlIFwiLVwiOlxuICAgICAgICAgIHJldHVybiBudW1iZXIoKTtcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICByZXR1cm4gY2ggPj0gXCIwXCIgJiYgXCI5XCIgPj0gY2ggPyBudW1iZXIoKSA6IHdvcmQoKVxuICAgICAgfVxuICAgIH0sXG4gICAgZnVuY3Rpb24oc291cmNlLCByZXZpdmVyKSB7XG4gICAgICB2YXIgcmVzdWx0O1xuICAgICAgcmV0dXJuIHRleHQgPSBzb3VyY2UsIGF0ID0gMCwgY2ggPSBcIiBcIiwgcmVzdWx0ID0gdmFsdWUoKSwgd2hpdGUoKSwgY2ggJiYgZXJyb3IoXCJTeW50YXggZXJyb3JcIiksIFwiZnVuY3Rpb25cIiA9PSB0eXBlb2YgcmV2aXZlciA/IGZ1bmN0aW9uIHdhbGsoaG9sZGVyLCBrZXkpIHtcbiAgICAgICAgdmFyIGssIHYsIHZhbHVlID0gaG9sZGVyW2tleV07XG4gICAgICAgIGlmICh2YWx1ZSAmJiBcIm9iamVjdFwiID09IHR5cGVvZiB2YWx1ZSlcbiAgICAgICAgICBmb3IgKGsgaW4gdmFsdWUpIE9iamVjdC5oYXNPd25Qcm9wZXJ0eS5jYWxsKHZhbHVlLCBrKSAmJiAodiA9IHdhbGsodmFsdWUsIGspLCB2b2lkIDAgIT09IHYgPyB2YWx1ZVtrXSA9IHYgOiBkZWxldGUgdmFsdWVba10pO1xuICAgICAgICByZXR1cm4gcmV2aXZlci5jYWxsKGhvbGRlciwga2V5LCB2YWx1ZSlcbiAgICAgIH0oe1xuICAgICAgICBcIlwiOiByZXN1bHRcbiAgICAgIH0sIFwiXCIpIDogcmVzdWx0XG4gICAgfVxufSksIGFjZS5kZWZpbmUoXCJhY2UvbW9kZS9qc29uX3dvcmtlclwiLCBbXCJyZXF1aXJlXCIsIFwiZXhwb3J0c1wiLCBcIm1vZHVsZVwiLCBcImFjZS9saWIvb29wXCIsIFwiYWNlL3dvcmtlci9taXJyb3JcIiwgXCJhY2UvbW9kZS9qc29uL2pzb25fcGFyc2VcIl0sIGZ1bmN0aW9uKGFjZXF1aXJlLCBleHBvcnRzKSB7XG4gIFwidXNlIHN0cmljdFwiO1xuICB2YXIgb29wID0gYWNlcXVpcmUoXCIuLi9saWIvb29wXCIpLFxuICAgIE1pcnJvciA9IGFjZXF1aXJlKFwiLi4vd29ya2VyL21pcnJvclwiKS5NaXJyb3IsXG4gICAgcGFyc2UgPSBhY2VxdWlyZShcIi4vanNvbi9qc29uX3BhcnNlXCIpLFxuICAgIEpzb25Xb3JrZXIgPSBleHBvcnRzLkpzb25Xb3JrZXIgPSBmdW5jdGlvbihzZW5kZXIpIHtcbiAgICAgIE1pcnJvci5jYWxsKHRoaXMsIHNlbmRlciksIHRoaXMuc2V0VGltZW91dCgyMDApXG4gICAgfTtcbiAgb29wLmluaGVyaXRzKEpzb25Xb3JrZXIsIE1pcnJvciksXG4gICAgZnVuY3Rpb24oKSB7XG4gICAgICB0aGlzLm9uVXBkYXRlID0gZnVuY3Rpb24oKSB7XG4gICAgICAgIHZhciB2YWx1ZSA9IHRoaXMuZG9jLmdldFZhbHVlKCksXG4gICAgICAgICAgZXJyb3JzID0gW107XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgdmFsdWUgJiYgcGFyc2UodmFsdWUpXG4gICAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgICB2YXIgcG9zID0gdGhpcy5kb2MuaW5kZXhUb1Bvc2l0aW9uKGUuYXQgLSAxKTtcbiAgICAgICAgICBlcnJvcnMucHVzaCh7XG4gICAgICAgICAgICByb3c6IHBvcy5yb3csXG4gICAgICAgICAgICBjb2x1bW46IHBvcy5jb2x1bW4sXG4gICAgICAgICAgICB0ZXh0OiBlLm1lc3NhZ2UsXG4gICAgICAgICAgICB0eXBlOiBcImVycm9yXCJcbiAgICAgICAgICB9KVxuICAgICAgICB9XG4gICAgICAgIHRoaXMuc2VuZGVyLmVtaXQoXCJhbm5vdGF0ZVwiLCBlcnJvcnMpXG4gICAgICB9XG4gICAgfS5jYWxsKEpzb25Xb3JrZXIucHJvdG90eXBlKVxufSksIGFjZS5kZWZpbmUoXCJhY2UvbGliL2VzNS1zaGltXCIsIFtcInJlcXVpcmVcIiwgXCJleHBvcnRzXCIsIFwibW9kdWxlXCJdLCBmdW5jdGlvbigpIHtcbiAgZnVuY3Rpb24gRW1wdHkoKSB7fVxuXG4gIGZ1bmN0aW9uIGRvZXNEZWZpbmVQcm9wZXJ0eVdvcmsob2JqZWN0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBPYmplY3QuZGVmaW5lUHJvcGVydHkob2JqZWN0LCBcInNlbnRpbmVsXCIsIHt9KSwgXCJzZW50aW5lbFwiIGluIG9iamVjdFxuICAgIH0gY2F0Y2ggKGV4Y2VwdGlvbikge31cbiAgfVxuXG4gIGZ1bmN0aW9uIHRvSW50ZWdlcihuKSB7XG4gICAgcmV0dXJuIG4gPSArbiwgbiAhPT0gbiA/IG4gPSAwIDogMCAhPT0gbiAmJiBuICE9PSAxIC8gMCAmJiBuICE9PSAtKDEgLyAwKSAmJiAobiA9IChuID4gMCB8fCAtMSkgKiBNYXRoLmZsb29yKE1hdGguYWJzKG4pKSksIG5cbiAgfVxuICBGdW5jdGlvbi5wcm90b3R5cGUuYmluZCB8fCAoRnVuY3Rpb24ucHJvdG90eXBlLmJpbmQgPSBmdW5jdGlvbih0aGF0KSB7XG4gICAgdmFyIHRhcmdldCA9IHRoaXM7XG4gICAgaWYgKFwiZnVuY3Rpb25cIiAhPSB0eXBlb2YgdGFyZ2V0KSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiRnVuY3Rpb24ucHJvdG90eXBlLmJpbmQgY2FsbGVkIG9uIGluY29tcGF0aWJsZSBcIiArIHRhcmdldCk7XG4gICAgdmFyIGFyZ3MgPSBzbGljZS5jYWxsKGFyZ3VtZW50cywgMSksXG4gICAgICBib3VuZCA9IGZ1bmN0aW9uKCkge1xuICAgICAgICBpZiAodGhpcyBpbnN0YW5jZW9mIGJvdW5kKSB7XG4gICAgICAgICAgdmFyIHJlc3VsdCA9IHRhcmdldC5hcHBseSh0aGlzLCBhcmdzLmNvbmNhdChzbGljZS5jYWxsKGFyZ3VtZW50cykpKTtcbiAgICAgICAgICByZXR1cm4gT2JqZWN0KHJlc3VsdCkgPT09IHJlc3VsdCA/IHJlc3VsdCA6IHRoaXNcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gdGFyZ2V0LmFwcGx5KHRoYXQsIGFyZ3MuY29uY2F0KHNsaWNlLmNhbGwoYXJndW1lbnRzKSkpXG4gICAgICB9O1xuICAgIHJldHVybiB0YXJnZXQucHJvdG90eXBlICYmIChFbXB0eS5wcm90b3R5cGUgPSB0YXJnZXQucHJvdG90eXBlLCBib3VuZC5wcm90b3R5cGUgPSBuZXcgRW1wdHksIEVtcHR5LnByb3RvdHlwZSA9IG51bGwpLCBib3VuZFxuICB9KTtcbiAgdmFyIGRlZmluZUdldHRlciwgZGVmaW5lU2V0dGVyLCBsb29rdXBHZXR0ZXIsIGxvb2t1cFNldHRlciwgc3VwcG9ydHNBY2Nlc3NvcnMsIGNhbGwgPSBGdW5jdGlvbi5wcm90b3R5cGUuY2FsbCxcbiAgICBwcm90b3R5cGVPZkFycmF5ID0gQXJyYXkucHJvdG90eXBlLFxuICAgIHByb3RvdHlwZU9mT2JqZWN0ID0gT2JqZWN0LnByb3RvdHlwZSxcbiAgICBzbGljZSA9IHByb3RvdHlwZU9mQXJyYXkuc2xpY2UsXG4gICAgX3RvU3RyaW5nID0gY2FsbC5iaW5kKHByb3RvdHlwZU9mT2JqZWN0LnRvU3RyaW5nKSxcbiAgICBvd25zID0gY2FsbC5iaW5kKHByb3RvdHlwZU9mT2JqZWN0Lmhhc093blByb3BlcnR5KTtcbiAgaWYgKChzdXBwb3J0c0FjY2Vzc29ycyA9IG93bnMocHJvdG90eXBlT2ZPYmplY3QsIFwiX19kZWZpbmVHZXR0ZXJfX1wiKSkgJiYgKGRlZmluZUdldHRlciA9IGNhbGwuYmluZChwcm90b3R5cGVPZk9iamVjdC5fX2RlZmluZUdldHRlcl9fKSwgZGVmaW5lU2V0dGVyID0gY2FsbC5iaW5kKHByb3RvdHlwZU9mT2JqZWN0Ll9fZGVmaW5lU2V0dGVyX18pLCBsb29rdXBHZXR0ZXIgPSBjYWxsLmJpbmQocHJvdG90eXBlT2ZPYmplY3QuX19sb29rdXBHZXR0ZXJfXyksIGxvb2t1cFNldHRlciA9IGNhbGwuYmluZChwcm90b3R5cGVPZk9iamVjdC5fX2xvb2t1cFNldHRlcl9fKSksIDIgIT0gWzEsIDJdLnNwbGljZSgwKS5sZW5ndGgpXG4gICAgaWYgKGZ1bmN0aW9uKCkge1xuICAgICAgICBmdW5jdGlvbiBtYWtlQXJyYXkobCkge1xuICAgICAgICAgIHZhciBhID0gQXJyYXkobCArIDIpO1xuICAgICAgICAgIHJldHVybiBhWzBdID0gYVsxXSA9IDAsIGFcbiAgICAgICAgfVxuICAgICAgICB2YXIgbGVuZ3RoQmVmb3JlLCBhcnJheSA9IFtdO1xuICAgICAgICByZXR1cm4gYXJyYXkuc3BsaWNlLmFwcGx5KGFycmF5LCBtYWtlQXJyYXkoMjApKSwgYXJyYXkuc3BsaWNlLmFwcGx5KGFycmF5LCBtYWtlQXJyYXkoMjYpKSwgbGVuZ3RoQmVmb3JlID0gYXJyYXkubGVuZ3RoLCBhcnJheS5zcGxpY2UoNSwgMCwgXCJYWFhcIiksIGxlbmd0aEJlZm9yZSArIDEgPT0gYXJyYXkubGVuZ3RoLCBsZW5ndGhCZWZvcmUgKyAxID09IGFycmF5Lmxlbmd0aCA/ICEwIDogdm9pZCAwXG4gICAgICB9KCkpIHtcbiAgICAgIHZhciBhcnJheV9zcGxpY2UgPSBBcnJheS5wcm90b3R5cGUuc3BsaWNlO1xuICAgICAgQXJyYXkucHJvdG90eXBlLnNwbGljZSA9IGZ1bmN0aW9uKHN0YXJ0LCBkZWxldGVDb3VudCkge1xuICAgICAgICByZXR1cm4gYXJndW1lbnRzLmxlbmd0aCA/IGFycmF5X3NwbGljZS5hcHBseSh0aGlzLCBbdm9pZCAwID09PSBzdGFydCA/IDAgOiBzdGFydCwgdm9pZCAwID09PSBkZWxldGVDb3VudCA/IHRoaXMubGVuZ3RoIC0gc3RhcnQgOiBkZWxldGVDb3VudF0uY29uY2F0KHNsaWNlLmNhbGwoYXJndW1lbnRzLCAyKSkpIDogW11cbiAgICAgIH1cbiAgICB9IGVsc2UgQXJyYXkucHJvdG90eXBlLnNwbGljZSA9IGZ1bmN0aW9uKHBvcywgcmVtb3ZlQ291bnQpIHtcbiAgICAgIHZhciBsZW5ndGggPSB0aGlzLmxlbmd0aDtcbiAgICAgIHBvcyA+IDAgPyBwb3MgPiBsZW5ndGggJiYgKHBvcyA9IGxlbmd0aCkgOiB2b2lkIDAgPT0gcG9zID8gcG9zID0gMCA6IDAgPiBwb3MgJiYgKHBvcyA9IE1hdGgubWF4KGxlbmd0aCArIHBvcywgMCkpLCBsZW5ndGggPiBwb3MgKyByZW1vdmVDb3VudCB8fCAocmVtb3ZlQ291bnQgPSBsZW5ndGggLSBwb3MpO1xuICAgICAgdmFyIHJlbW92ZWQgPSB0aGlzLnNsaWNlKHBvcywgcG9zICsgcmVtb3ZlQ291bnQpLFxuICAgICAgICBpbnNlcnQgPSBzbGljZS5jYWxsKGFyZ3VtZW50cywgMiksXG4gICAgICAgIGFkZCA9IGluc2VydC5sZW5ndGg7XG4gICAgICBpZiAocG9zID09PSBsZW5ndGgpIGFkZCAmJiB0aGlzLnB1c2guYXBwbHkodGhpcywgaW5zZXJ0KTtcbiAgICAgIGVsc2Uge1xuICAgICAgICB2YXIgcmVtb3ZlID0gTWF0aC5taW4ocmVtb3ZlQ291bnQsIGxlbmd0aCAtIHBvcyksXG4gICAgICAgICAgdGFpbE9sZFBvcyA9IHBvcyArIHJlbW92ZSxcbiAgICAgICAgICB0YWlsTmV3UG9zID0gdGFpbE9sZFBvcyArIGFkZCAtIHJlbW92ZSxcbiAgICAgICAgICB0YWlsQ291bnQgPSBsZW5ndGggLSB0YWlsT2xkUG9zLFxuICAgICAgICAgIGxlbmd0aEFmdGVyUmVtb3ZlID0gbGVuZ3RoIC0gcmVtb3ZlO1xuICAgICAgICBpZiAodGFpbE9sZFBvcyA+IHRhaWxOZXdQb3MpXG4gICAgICAgICAgZm9yICh2YXIgaSA9IDA7IHRhaWxDb3VudCA+IGk7ICsraSkgdGhpc1t0YWlsTmV3UG9zICsgaV0gPSB0aGlzW3RhaWxPbGRQb3MgKyBpXTtcbiAgICAgICAgZWxzZSBpZiAodGFpbE5ld1BvcyA+IHRhaWxPbGRQb3MpXG4gICAgICAgICAgZm9yIChpID0gdGFpbENvdW50OyBpLS07KSB0aGlzW3RhaWxOZXdQb3MgKyBpXSA9IHRoaXNbdGFpbE9sZFBvcyArIGldO1xuICAgICAgICBpZiAoYWRkICYmIHBvcyA9PT0gbGVuZ3RoQWZ0ZXJSZW1vdmUpIHRoaXMubGVuZ3RoID0gbGVuZ3RoQWZ0ZXJSZW1vdmUsIHRoaXMucHVzaC5hcHBseSh0aGlzLCBpbnNlcnQpO1xuICAgICAgICBlbHNlXG4gICAgICAgICAgZm9yICh0aGlzLmxlbmd0aCA9IGxlbmd0aEFmdGVyUmVtb3ZlICsgYWRkLCBpID0gMDsgYWRkID4gaTsgKytpKSB0aGlzW3BvcyArIGldID0gaW5zZXJ0W2ldXG4gICAgICB9XG4gICAgICByZXR1cm4gcmVtb3ZlZFxuICAgIH07XG4gIEFycmF5LmlzQXJyYXkgfHwgKEFycmF5LmlzQXJyYXkgPSBmdW5jdGlvbihvYmopIHtcbiAgICByZXR1cm4gXCJbb2JqZWN0IEFycmF5XVwiID09IF90b1N0cmluZyhvYmopXG4gIH0pO1xuICB2YXIgYm94ZWRTdHJpbmcgPSBPYmplY3QoXCJhXCIpLFxuICAgIHNwbGl0U3RyaW5nID0gXCJhXCIgIT0gYm94ZWRTdHJpbmdbMF0gfHwgISgwIGluIGJveGVkU3RyaW5nKTtcbiAgaWYgKEFycmF5LnByb3RvdHlwZS5mb3JFYWNoIHx8IChBcnJheS5wcm90b3R5cGUuZm9yRWFjaCA9IGZ1bmN0aW9uKGZ1bikge1xuICAgICAgdmFyIG9iamVjdCA9IHRvT2JqZWN0KHRoaXMpLFxuICAgICAgICBzZWxmID0gc3BsaXRTdHJpbmcgJiYgXCJbb2JqZWN0IFN0cmluZ11cIiA9PSBfdG9TdHJpbmcodGhpcykgPyB0aGlzLnNwbGl0KFwiXCIpIDogb2JqZWN0LFxuICAgICAgICB0aGlzcCA9IGFyZ3VtZW50c1sxXSxcbiAgICAgICAgaSA9IC0xLFxuICAgICAgICBsZW5ndGggPSBzZWxmLmxlbmd0aCA+Pj4gMDtcbiAgICAgIGlmIChcIltvYmplY3QgRnVuY3Rpb25dXCIgIT0gX3RvU3RyaW5nKGZ1bikpIHRocm93IG5ldyBUeXBlRXJyb3I7XG4gICAgICBmb3IgKDsgbGVuZ3RoID4gKytpOykgaSBpbiBzZWxmICYmIGZ1bi5jYWxsKHRoaXNwLCBzZWxmW2ldLCBpLCBvYmplY3QpXG4gICAgfSksIEFycmF5LnByb3RvdHlwZS5tYXAgfHwgKEFycmF5LnByb3RvdHlwZS5tYXAgPSBmdW5jdGlvbihmdW4pIHtcbiAgICAgIHZhciBvYmplY3QgPSB0b09iamVjdCh0aGlzKSxcbiAgICAgICAgc2VsZiA9IHNwbGl0U3RyaW5nICYmIFwiW29iamVjdCBTdHJpbmddXCIgPT0gX3RvU3RyaW5nKHRoaXMpID8gdGhpcy5zcGxpdChcIlwiKSA6IG9iamVjdCxcbiAgICAgICAgbGVuZ3RoID0gc2VsZi5sZW5ndGggPj4+IDAsXG4gICAgICAgIHJlc3VsdCA9IEFycmF5KGxlbmd0aCksXG4gICAgICAgIHRoaXNwID0gYXJndW1lbnRzWzFdO1xuICAgICAgaWYgKFwiW29iamVjdCBGdW5jdGlvbl1cIiAhPSBfdG9TdHJpbmcoZnVuKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihmdW4gKyBcIiBpcyBub3QgYSBmdW5jdGlvblwiKTtcbiAgICAgIGZvciAodmFyIGkgPSAwOyBsZW5ndGggPiBpOyBpKyspIGkgaW4gc2VsZiAmJiAocmVzdWx0W2ldID0gZnVuLmNhbGwodGhpc3AsIHNlbGZbaV0sIGksIG9iamVjdCkpO1xuICAgICAgcmV0dXJuIHJlc3VsdFxuICAgIH0pLCBBcnJheS5wcm90b3R5cGUuZmlsdGVyIHx8IChBcnJheS5wcm90b3R5cGUuZmlsdGVyID0gZnVuY3Rpb24oZnVuKSB7XG4gICAgICB2YXIgdmFsdWUsIG9iamVjdCA9IHRvT2JqZWN0KHRoaXMpLFxuICAgICAgICBzZWxmID0gc3BsaXRTdHJpbmcgJiYgXCJbb2JqZWN0IFN0cmluZ11cIiA9PSBfdG9TdHJpbmcodGhpcykgPyB0aGlzLnNwbGl0KFwiXCIpIDogb2JqZWN0LFxuICAgICAgICBsZW5ndGggPSBzZWxmLmxlbmd0aCA+Pj4gMCxcbiAgICAgICAgcmVzdWx0ID0gW10sXG4gICAgICAgIHRoaXNwID0gYXJndW1lbnRzWzFdO1xuICAgICAgaWYgKFwiW29iamVjdCBGdW5jdGlvbl1cIiAhPSBfdG9TdHJpbmcoZnVuKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihmdW4gKyBcIiBpcyBub3QgYSBmdW5jdGlvblwiKTtcbiAgICAgIGZvciAodmFyIGkgPSAwOyBsZW5ndGggPiBpOyBpKyspIGkgaW4gc2VsZiAmJiAodmFsdWUgPSBzZWxmW2ldLCBmdW4uY2FsbCh0aGlzcCwgdmFsdWUsIGksIG9iamVjdCkgJiYgcmVzdWx0LnB1c2godmFsdWUpKTtcbiAgICAgIHJldHVybiByZXN1bHRcbiAgICB9KSwgQXJyYXkucHJvdG90eXBlLmV2ZXJ5IHx8IChBcnJheS5wcm90b3R5cGUuZXZlcnkgPSBmdW5jdGlvbihmdW4pIHtcbiAgICAgIHZhciBvYmplY3QgPSB0b09iamVjdCh0aGlzKSxcbiAgICAgICAgc2VsZiA9IHNwbGl0U3RyaW5nICYmIFwiW29iamVjdCBTdHJpbmddXCIgPT0gX3RvU3RyaW5nKHRoaXMpID8gdGhpcy5zcGxpdChcIlwiKSA6IG9iamVjdCxcbiAgICAgICAgbGVuZ3RoID0gc2VsZi5sZW5ndGggPj4+IDAsXG4gICAgICAgIHRoaXNwID0gYXJndW1lbnRzWzFdO1xuICAgICAgaWYgKFwiW29iamVjdCBGdW5jdGlvbl1cIiAhPSBfdG9TdHJpbmcoZnVuKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihmdW4gKyBcIiBpcyBub3QgYSBmdW5jdGlvblwiKTtcbiAgICAgIGZvciAodmFyIGkgPSAwOyBsZW5ndGggPiBpOyBpKyspXG4gICAgICAgIGlmIChpIGluIHNlbGYgJiYgIWZ1bi5jYWxsKHRoaXNwLCBzZWxmW2ldLCBpLCBvYmplY3QpKSByZXR1cm4gITE7XG4gICAgICByZXR1cm4gITBcbiAgICB9KSwgQXJyYXkucHJvdG90eXBlLnNvbWUgfHwgKEFycmF5LnByb3RvdHlwZS5zb21lID0gZnVuY3Rpb24oZnVuKSB7XG4gICAgICB2YXIgb2JqZWN0ID0gdG9PYmplY3QodGhpcyksXG4gICAgICAgIHNlbGYgPSBzcGxpdFN0cmluZyAmJiBcIltvYmplY3QgU3RyaW5nXVwiID09IF90b1N0cmluZyh0aGlzKSA/IHRoaXMuc3BsaXQoXCJcIikgOiBvYmplY3QsXG4gICAgICAgIGxlbmd0aCA9IHNlbGYubGVuZ3RoID4+PiAwLFxuICAgICAgICB0aGlzcCA9IGFyZ3VtZW50c1sxXTtcbiAgICAgIGlmIChcIltvYmplY3QgRnVuY3Rpb25dXCIgIT0gX3RvU3RyaW5nKGZ1bikpIHRocm93IG5ldyBUeXBlRXJyb3IoZnVuICsgXCIgaXMgbm90IGEgZnVuY3Rpb25cIik7XG4gICAgICBmb3IgKHZhciBpID0gMDsgbGVuZ3RoID4gaTsgaSsrKVxuICAgICAgICBpZiAoaSBpbiBzZWxmICYmIGZ1bi5jYWxsKHRoaXNwLCBzZWxmW2ldLCBpLCBvYmplY3QpKSByZXR1cm4gITA7XG4gICAgICByZXR1cm4gITFcbiAgICB9KSwgQXJyYXkucHJvdG90eXBlLnJlZHVjZSB8fCAoQXJyYXkucHJvdG90eXBlLnJlZHVjZSA9IGZ1bmN0aW9uKGZ1bikge1xuICAgICAgdmFyIG9iamVjdCA9IHRvT2JqZWN0KHRoaXMpLFxuICAgICAgICBzZWxmID0gc3BsaXRTdHJpbmcgJiYgXCJbb2JqZWN0IFN0cmluZ11cIiA9PSBfdG9TdHJpbmcodGhpcykgPyB0aGlzLnNwbGl0KFwiXCIpIDogb2JqZWN0LFxuICAgICAgICBsZW5ndGggPSBzZWxmLmxlbmd0aCA+Pj4gMDtcbiAgICAgIGlmIChcIltvYmplY3QgRnVuY3Rpb25dXCIgIT0gX3RvU3RyaW5nKGZ1bikpIHRocm93IG5ldyBUeXBlRXJyb3IoZnVuICsgXCIgaXMgbm90IGEgZnVuY3Rpb25cIik7XG4gICAgICBpZiAoIWxlbmd0aCAmJiAxID09IGFyZ3VtZW50cy5sZW5ndGgpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJyZWR1Y2Ugb2YgZW1wdHkgYXJyYXkgd2l0aCBubyBpbml0aWFsIHZhbHVlXCIpO1xuICAgICAgdmFyIHJlc3VsdCwgaSA9IDA7XG4gICAgICBpZiAoYXJndW1lbnRzLmxlbmd0aCA+PSAyKSByZXN1bHQgPSBhcmd1bWVudHNbMV07XG4gICAgICBlbHNlXG4gICAgICAgIGZvciAoOzspIHtcbiAgICAgICAgICBpZiAoaSBpbiBzZWxmKSB7XG4gICAgICAgICAgICByZXN1bHQgPSBzZWxmW2krK107XG4gICAgICAgICAgICBicmVha1xuICAgICAgICAgIH1cbiAgICAgICAgICBpZiAoKytpID49IGxlbmd0aCkgdGhyb3cgbmV3IFR5cGVFcnJvcihcInJlZHVjZSBvZiBlbXB0eSBhcnJheSB3aXRoIG5vIGluaXRpYWwgdmFsdWVcIilcbiAgICAgICAgfVxuICAgICAgZm9yICg7IGxlbmd0aCA+IGk7IGkrKykgaSBpbiBzZWxmICYmIChyZXN1bHQgPSBmdW4uY2FsbCh2b2lkIDAsIHJlc3VsdCwgc2VsZltpXSwgaSwgb2JqZWN0KSk7XG4gICAgICByZXR1cm4gcmVzdWx0XG4gICAgfSksIEFycmF5LnByb3RvdHlwZS5yZWR1Y2VSaWdodCB8fCAoQXJyYXkucHJvdG90eXBlLnJlZHVjZVJpZ2h0ID0gZnVuY3Rpb24oZnVuKSB7XG4gICAgICB2YXIgb2JqZWN0ID0gdG9PYmplY3QodGhpcyksXG4gICAgICAgIHNlbGYgPSBzcGxpdFN0cmluZyAmJiBcIltvYmplY3QgU3RyaW5nXVwiID09IF90b1N0cmluZyh0aGlzKSA/IHRoaXMuc3BsaXQoXCJcIikgOiBvYmplY3QsXG4gICAgICAgIGxlbmd0aCA9IHNlbGYubGVuZ3RoID4+PiAwO1xuICAgICAgaWYgKFwiW29iamVjdCBGdW5jdGlvbl1cIiAhPSBfdG9TdHJpbmcoZnVuKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihmdW4gKyBcIiBpcyBub3QgYSBmdW5jdGlvblwiKTtcbiAgICAgIGlmICghbGVuZ3RoICYmIDEgPT0gYXJndW1lbnRzLmxlbmd0aCkgdGhyb3cgbmV3IFR5cGVFcnJvcihcInJlZHVjZVJpZ2h0IG9mIGVtcHR5IGFycmF5IHdpdGggbm8gaW5pdGlhbCB2YWx1ZVwiKTtcbiAgICAgIHZhciByZXN1bHQsIGkgPSBsZW5ndGggLSAxO1xuICAgICAgaWYgKGFyZ3VtZW50cy5sZW5ndGggPj0gMikgcmVzdWx0ID0gYXJndW1lbnRzWzFdO1xuICAgICAgZWxzZVxuICAgICAgICBmb3IgKDs7KSB7XG4gICAgICAgICAgaWYgKGkgaW4gc2VsZikge1xuICAgICAgICAgICAgcmVzdWx0ID0gc2VsZltpLS1dO1xuICAgICAgICAgICAgYnJlYWtcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKDAgPiAtLWkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJyZWR1Y2VSaWdodCBvZiBlbXB0eSBhcnJheSB3aXRoIG5vIGluaXRpYWwgdmFsdWVcIilcbiAgICAgICAgfVxuICAgICAgZG8gaSBpbiB0aGlzICYmIChyZXN1bHQgPSBmdW4uY2FsbCh2b2lkIDAsIHJlc3VsdCwgc2VsZltpXSwgaSwgb2JqZWN0KSk7IHdoaWxlIChpLS0pO1xuICAgICAgcmV0dXJuIHJlc3VsdFxuICAgIH0pLCBBcnJheS5wcm90b3R5cGUuaW5kZXhPZiAmJiAtMSA9PSBbMCwgMV0uaW5kZXhPZigxLCAyKSB8fCAoQXJyYXkucHJvdG90eXBlLmluZGV4T2YgPSBmdW5jdGlvbihzb3VnaHQpIHtcbiAgICAgIHZhciBzZWxmID0gc3BsaXRTdHJpbmcgJiYgXCJbb2JqZWN0IFN0cmluZ11cIiA9PSBfdG9TdHJpbmcodGhpcykgPyB0aGlzLnNwbGl0KFwiXCIpIDogdG9PYmplY3QodGhpcyksXG4gICAgICAgIGxlbmd0aCA9IHNlbGYubGVuZ3RoID4+PiAwO1xuICAgICAgaWYgKCFsZW5ndGgpIHJldHVybiAtMTtcbiAgICAgIHZhciBpID0gMDtcbiAgICAgIGZvciAoYXJndW1lbnRzLmxlbmd0aCA+IDEgJiYgKGkgPSB0b0ludGVnZXIoYXJndW1lbnRzWzFdKSksIGkgPSBpID49IDAgPyBpIDogTWF0aC5tYXgoMCwgbGVuZ3RoICsgaSk7IGxlbmd0aCA+IGk7IGkrKylcbiAgICAgICAgaWYgKGkgaW4gc2VsZiAmJiBzZWxmW2ldID09PSBzb3VnaHQpIHJldHVybiBpO1xuICAgICAgcmV0dXJuIC0xXG4gICAgfSksIEFycmF5LnByb3RvdHlwZS5sYXN0SW5kZXhPZiAmJiAtMSA9PSBbMCwgMV0ubGFzdEluZGV4T2YoMCwgLTMpIHx8IChBcnJheS5wcm90b3R5cGUubGFzdEluZGV4T2YgPSBmdW5jdGlvbihzb3VnaHQpIHtcbiAgICAgIHZhciBzZWxmID0gc3BsaXRTdHJpbmcgJiYgXCJbb2JqZWN0IFN0cmluZ11cIiA9PSBfdG9TdHJpbmcodGhpcykgPyB0aGlzLnNwbGl0KFwiXCIpIDogdG9PYmplY3QodGhpcyksXG4gICAgICAgIGxlbmd0aCA9IHNlbGYubGVuZ3RoID4+PiAwO1xuICAgICAgaWYgKCFsZW5ndGgpIHJldHVybiAtMTtcbiAgICAgIHZhciBpID0gbGVuZ3RoIC0gMTtcbiAgICAgIGZvciAoYXJndW1lbnRzLmxlbmd0aCA+IDEgJiYgKGkgPSBNYXRoLm1pbihpLCB0b0ludGVnZXIoYXJndW1lbnRzWzFdKSkpLCBpID0gaSA+PSAwID8gaSA6IGxlbmd0aCAtIE1hdGguYWJzKGkpOyBpID49IDA7IGktLSlcbiAgICAgICAgaWYgKGkgaW4gc2VsZiAmJiBzb3VnaHQgPT09IHNlbGZbaV0pIHJldHVybiBpO1xuICAgICAgcmV0dXJuIC0xXG4gICAgfSksIE9iamVjdC5nZXRQcm90b3R5cGVPZiB8fCAoT2JqZWN0LmdldFByb3RvdHlwZU9mID0gZnVuY3Rpb24ob2JqZWN0KSB7XG4gICAgICByZXR1cm4gb2JqZWN0Ll9fcHJvdG9fXyB8fCAob2JqZWN0LmNvbnN0cnVjdG9yID8gb2JqZWN0LmNvbnN0cnVjdG9yLnByb3RvdHlwZSA6IHByb3RvdHlwZU9mT2JqZWN0KVxuICAgIH0pLCAhT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcikge1xuICAgIHZhciBFUlJfTk9OX09CSkVDVCA9IFwiT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvciBjYWxsZWQgb24gYSBub24tb2JqZWN0OiBcIjtcbiAgICBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yID0gZnVuY3Rpb24ob2JqZWN0LCBwcm9wZXJ0eSkge1xuICAgICAgaWYgKFwib2JqZWN0XCIgIT0gdHlwZW9mIG9iamVjdCAmJiBcImZ1bmN0aW9uXCIgIT0gdHlwZW9mIG9iamVjdCB8fCBudWxsID09PSBvYmplY3QpIHRocm93IG5ldyBUeXBlRXJyb3IoRVJSX05PTl9PQkpFQ1QgKyBvYmplY3QpO1xuICAgICAgaWYgKG93bnMob2JqZWN0LCBwcm9wZXJ0eSkpIHtcbiAgICAgICAgdmFyIGRlc2NyaXB0b3IsIGdldHRlciwgc2V0dGVyO1xuICAgICAgICBpZiAoZGVzY3JpcHRvciA9IHtcbiAgICAgICAgICAgIGVudW1lcmFibGU6ICEwLFxuICAgICAgICAgICAgY29uZmlndXJhYmxlOiAhMFxuICAgICAgICAgIH0sIHN1cHBvcnRzQWNjZXNzb3JzKSB7XG4gICAgICAgICAgdmFyIHByb3RvdHlwZSA9IG9iamVjdC5fX3Byb3RvX187XG4gICAgICAgICAgb2JqZWN0Ll9fcHJvdG9fXyA9IHByb3RvdHlwZU9mT2JqZWN0O1xuICAgICAgICAgIHZhciBnZXR0ZXIgPSBsb29rdXBHZXR0ZXIob2JqZWN0LCBwcm9wZXJ0eSksXG4gICAgICAgICAgICBzZXR0ZXIgPSBsb29rdXBTZXR0ZXIob2JqZWN0LCBwcm9wZXJ0eSk7XG4gICAgICAgICAgaWYgKG9iamVjdC5fX3Byb3RvX18gPSBwcm90b3R5cGUsIGdldHRlciB8fCBzZXR0ZXIpIHJldHVybiBnZXR0ZXIgJiYgKGRlc2NyaXB0b3IuZ2V0ID0gZ2V0dGVyKSwgc2V0dGVyICYmIChkZXNjcmlwdG9yLnNldCA9IHNldHRlciksIGRlc2NyaXB0b3JcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gZGVzY3JpcHRvci52YWx1ZSA9IG9iamVjdFtwcm9wZXJ0eV0sIGRlc2NyaXB0b3JcbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eU5hbWVzIHx8IChPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcyA9IGZ1bmN0aW9uKG9iamVjdCkge1xuICAgICAgcmV0dXJuIE9iamVjdC5rZXlzKG9iamVjdClcbiAgICB9KSwgIU9iamVjdC5jcmVhdGUpIHtcbiAgICB2YXIgY3JlYXRlRW1wdHk7XG4gICAgY3JlYXRlRW1wdHkgPSBudWxsID09PSBPYmplY3QucHJvdG90eXBlLl9fcHJvdG9fXyA/IGZ1bmN0aW9uKCkge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgX19wcm90b19fOiBudWxsXG4gICAgICB9XG4gICAgfSA6IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIGVtcHR5ID0ge307XG4gICAgICBmb3IgKHZhciBpIGluIGVtcHR5KSBlbXB0eVtpXSA9IG51bGw7XG4gICAgICByZXR1cm4gZW1wdHkuY29uc3RydWN0b3IgPSBlbXB0eS5oYXNPd25Qcm9wZXJ0eSA9IGVtcHR5LnByb3BlcnR5SXNFbnVtZXJhYmxlID0gZW1wdHkuaXNQcm90b3R5cGVPZiA9IGVtcHR5LnRvTG9jYWxlU3RyaW5nID0gZW1wdHkudG9TdHJpbmcgPSBlbXB0eS52YWx1ZU9mID0gZW1wdHkuX19wcm90b19fID0gbnVsbCwgZW1wdHlcbiAgICB9LCBPYmplY3QuY3JlYXRlID0gZnVuY3Rpb24ocHJvdG90eXBlLCBwcm9wZXJ0aWVzKSB7XG4gICAgICB2YXIgb2JqZWN0O1xuICAgICAgaWYgKG51bGwgPT09IHByb3RvdHlwZSkgb2JqZWN0ID0gY3JlYXRlRW1wdHkoKTtcbiAgICAgIGVsc2Uge1xuICAgICAgICBpZiAoXCJvYmplY3RcIiAhPSB0eXBlb2YgcHJvdG90eXBlKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwidHlwZW9mIHByb3RvdHlwZVtcIiArIHR5cGVvZiBwcm90b3R5cGUgKyBcIl0gIT0gJ29iamVjdCdcIik7XG4gICAgICAgIHZhciBUeXBlID0gZnVuY3Rpb24oKSB7fTtcbiAgICAgICAgVHlwZS5wcm90b3R5cGUgPSBwcm90b3R5cGUsIG9iamVjdCA9IG5ldyBUeXBlLCBvYmplY3QuX19wcm90b19fID0gcHJvdG90eXBlXG4gICAgICB9XG4gICAgICByZXR1cm4gdm9pZCAwICE9PSBwcm9wZXJ0aWVzICYmIE9iamVjdC5kZWZpbmVQcm9wZXJ0aWVzKG9iamVjdCwgcHJvcGVydGllcyksIG9iamVjdFxuICAgIH1cbiAgfVxuICBpZiAoT2JqZWN0LmRlZmluZVByb3BlcnR5KSB7XG4gICAgdmFyIGRlZmluZVByb3BlcnR5V29ya3NPbk9iamVjdCA9IGRvZXNEZWZpbmVQcm9wZXJ0eVdvcmsoe30pLFxuICAgICAgZGVmaW5lUHJvcGVydHlXb3Jrc09uRG9tID0gXCJ1bmRlZmluZWRcIiA9PSB0eXBlb2YgZG9jdW1lbnQgfHwgZG9lc0RlZmluZVByb3BlcnR5V29yayhkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpKTtcbiAgICBpZiAoIWRlZmluZVByb3BlcnR5V29ya3NPbk9iamVjdCB8fCAhZGVmaW5lUHJvcGVydHlXb3Jrc09uRG9tKSB2YXIgZGVmaW5lUHJvcGVydHlGYWxsYmFjayA9IE9iamVjdC5kZWZpbmVQcm9wZXJ0eVxuICB9XG4gIGlmICghT2JqZWN0LmRlZmluZVByb3BlcnR5IHx8IGRlZmluZVByb3BlcnR5RmFsbGJhY2spIHtcbiAgICB2YXIgRVJSX05PTl9PQkpFQ1RfREVTQ1JJUFRPUiA9IFwiUHJvcGVydHkgZGVzY3JpcHRpb24gbXVzdCBiZSBhbiBvYmplY3Q6IFwiLFxuICAgICAgRVJSX05PTl9PQkpFQ1RfVEFSR0VUID0gXCJPYmplY3QuZGVmaW5lUHJvcGVydHkgY2FsbGVkIG9uIG5vbi1vYmplY3Q6IFwiLFxuICAgICAgRVJSX0FDQ0VTU09SU19OT1RfU1VQUE9SVEVEID0gXCJnZXR0ZXJzICYgc2V0dGVycyBjYW4gbm90IGJlIGRlZmluZWQgb24gdGhpcyBqYXZhc2NyaXB0IGVuZ2luZVwiO1xuICAgIE9iamVjdC5kZWZpbmVQcm9wZXJ0eSA9IGZ1bmN0aW9uKG9iamVjdCwgcHJvcGVydHksIGRlc2NyaXB0b3IpIHtcbiAgICAgIGlmIChcIm9iamVjdFwiICE9IHR5cGVvZiBvYmplY3QgJiYgXCJmdW5jdGlvblwiICE9IHR5cGVvZiBvYmplY3QgfHwgbnVsbCA9PT0gb2JqZWN0KSB0aHJvdyBuZXcgVHlwZUVycm9yKEVSUl9OT05fT0JKRUNUX1RBUkdFVCArIG9iamVjdCk7XG4gICAgICBpZiAoXCJvYmplY3RcIiAhPSB0eXBlb2YgZGVzY3JpcHRvciAmJiBcImZ1bmN0aW9uXCIgIT0gdHlwZW9mIGRlc2NyaXB0b3IgfHwgbnVsbCA9PT0gZGVzY3JpcHRvcikgdGhyb3cgbmV3IFR5cGVFcnJvcihFUlJfTk9OX09CSkVDVF9ERVNDUklQVE9SICsgZGVzY3JpcHRvcik7XG4gICAgICBpZiAoZGVmaW5lUHJvcGVydHlGYWxsYmFjaykgdHJ5IHtcbiAgICAgICAgcmV0dXJuIGRlZmluZVByb3BlcnR5RmFsbGJhY2suY2FsbChPYmplY3QsIG9iamVjdCwgcHJvcGVydHksIGRlc2NyaXB0b3IpXG4gICAgICB9IGNhdGNoIChleGNlcHRpb24pIHt9XG4gICAgICBpZiAob3ducyhkZXNjcmlwdG9yLCBcInZhbHVlXCIpKVxuICAgICAgICBpZiAoc3VwcG9ydHNBY2Nlc3NvcnMgJiYgKGxvb2t1cEdldHRlcihvYmplY3QsIHByb3BlcnR5KSB8fCBsb29rdXBTZXR0ZXIob2JqZWN0LCBwcm9wZXJ0eSkpKSB7XG4gICAgICAgICAgdmFyIHByb3RvdHlwZSA9IG9iamVjdC5fX3Byb3RvX187XG4gICAgICAgICAgb2JqZWN0Ll9fcHJvdG9fXyA9IHByb3RvdHlwZU9mT2JqZWN0LCBkZWxldGUgb2JqZWN0W3Byb3BlcnR5XSwgb2JqZWN0W3Byb3BlcnR5XSA9IGRlc2NyaXB0b3IudmFsdWUsIG9iamVjdC5fX3Byb3RvX18gPSBwcm90b3R5cGVcbiAgICAgICAgfSBlbHNlIG9iamVjdFtwcm9wZXJ0eV0gPSBkZXNjcmlwdG9yLnZhbHVlO1xuICAgICAgZWxzZSB7XG4gICAgICAgIGlmICghc3VwcG9ydHNBY2Nlc3NvcnMpIHRocm93IG5ldyBUeXBlRXJyb3IoRVJSX0FDQ0VTU09SU19OT1RfU1VQUE9SVEVEKTtcbiAgICAgICAgb3ducyhkZXNjcmlwdG9yLCBcImdldFwiKSAmJiBkZWZpbmVHZXR0ZXIob2JqZWN0LCBwcm9wZXJ0eSwgZGVzY3JpcHRvci5nZXQpLCBvd25zKGRlc2NyaXB0b3IsIFwic2V0XCIpICYmIGRlZmluZVNldHRlcihvYmplY3QsIHByb3BlcnR5LCBkZXNjcmlwdG9yLnNldClcbiAgICAgIH1cbiAgICAgIHJldHVybiBvYmplY3RcbiAgICB9XG4gIH1cbiAgT2JqZWN0LmRlZmluZVByb3BlcnRpZXMgfHwgKE9iamVjdC5kZWZpbmVQcm9wZXJ0aWVzID0gZnVuY3Rpb24ob2JqZWN0LCBwcm9wZXJ0aWVzKSB7XG4gICAgZm9yICh2YXIgcHJvcGVydHkgaW4gcHJvcGVydGllcykgb3ducyhwcm9wZXJ0aWVzLCBwcm9wZXJ0eSkgJiYgT2JqZWN0LmRlZmluZVByb3BlcnR5KG9iamVjdCwgcHJvcGVydHksIHByb3BlcnRpZXNbcHJvcGVydHldKTtcbiAgICByZXR1cm4gb2JqZWN0XG4gIH0pLCBPYmplY3Quc2VhbCB8fCAoT2JqZWN0LnNlYWwgPSBmdW5jdGlvbihvYmplY3QpIHtcbiAgICByZXR1cm4gb2JqZWN0XG4gIH0pLCBPYmplY3QuZnJlZXplIHx8IChPYmplY3QuZnJlZXplID0gZnVuY3Rpb24ob2JqZWN0KSB7XG4gICAgcmV0dXJuIG9iamVjdFxuICB9KTtcbiAgdHJ5IHtcbiAgICBPYmplY3QuZnJlZXplKGZ1bmN0aW9uKCkge30pXG4gIH0gY2F0Y2ggKGV4Y2VwdGlvbikge1xuICAgIE9iamVjdC5mcmVlemUgPSBmdW5jdGlvbihmcmVlemVPYmplY3QpIHtcbiAgICAgIHJldHVybiBmdW5jdGlvbihvYmplY3QpIHtcbiAgICAgICAgcmV0dXJuIFwiZnVuY3Rpb25cIiA9PSB0eXBlb2Ygb2JqZWN0ID8gb2JqZWN0IDogZnJlZXplT2JqZWN0KG9iamVjdClcbiAgICAgIH1cbiAgICB9KE9iamVjdC5mcmVlemUpXG4gIH1cbiAgaWYgKE9iamVjdC5wcmV2ZW50RXh0ZW5zaW9ucyB8fCAoT2JqZWN0LnByZXZlbnRFeHRlbnNpb25zID0gZnVuY3Rpb24ob2JqZWN0KSB7XG4gICAgICByZXR1cm4gb2JqZWN0XG4gICAgfSksIE9iamVjdC5pc1NlYWxlZCB8fCAoT2JqZWN0LmlzU2VhbGVkID0gZnVuY3Rpb24oKSB7XG4gICAgICByZXR1cm4gITFcbiAgICB9KSwgT2JqZWN0LmlzRnJvemVuIHx8IChPYmplY3QuaXNGcm96ZW4gPSBmdW5jdGlvbigpIHtcbiAgICAgIHJldHVybiAhMVxuICAgIH0pLCBPYmplY3QuaXNFeHRlbnNpYmxlIHx8IChPYmplY3QuaXNFeHRlbnNpYmxlID0gZnVuY3Rpb24ob2JqZWN0KSB7XG4gICAgICBpZiAoT2JqZWN0KG9iamVjdCkgPT09IG9iamVjdCkgdGhyb3cgbmV3IFR5cGVFcnJvcjtcbiAgICAgIGZvciAodmFyIG5hbWUgPSBcIlwiOyBvd25zKG9iamVjdCwgbmFtZSk7KSBuYW1lICs9IFwiP1wiO1xuICAgICAgb2JqZWN0W25hbWVdID0gITA7XG4gICAgICB2YXIgcmV0dXJuVmFsdWUgPSBvd25zKG9iamVjdCwgbmFtZSk7XG4gICAgICByZXR1cm4gZGVsZXRlIG9iamVjdFtuYW1lXSwgcmV0dXJuVmFsdWVcbiAgICB9KSwgIU9iamVjdC5rZXlzKSB7XG4gICAgdmFyIGhhc0RvbnRFbnVtQnVnID0gITAsXG4gICAgICBkb250RW51bXMgPSBbXCJ0b1N0cmluZ1wiLCBcInRvTG9jYWxlU3RyaW5nXCIsIFwidmFsdWVPZlwiLCBcImhhc093blByb3BlcnR5XCIsIFwiaXNQcm90b3R5cGVPZlwiLCBcInByb3BlcnR5SXNFbnVtZXJhYmxlXCIsIFwiY29uc3RydWN0b3JcIl0sXG4gICAgICBkb250RW51bXNMZW5ndGggPSBkb250RW51bXMubGVuZ3RoO1xuICAgIGZvciAodmFyIGtleSBpbiB7XG4gICAgICAgIHRvU3RyaW5nOiBudWxsXG4gICAgICB9KSBoYXNEb250RW51bUJ1ZyA9ICExO1xuICAgIE9iamVjdC5rZXlzID0gZnVuY3Rpb24ob2JqZWN0KSB7XG4gICAgICBpZiAoXCJvYmplY3RcIiAhPSB0eXBlb2Ygb2JqZWN0ICYmIFwiZnVuY3Rpb25cIiAhPSB0eXBlb2Ygb2JqZWN0IHx8IG51bGwgPT09IG9iamVjdCkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIk9iamVjdC5rZXlzIGNhbGxlZCBvbiBhIG5vbi1vYmplY3RcIik7XG4gICAgICB2YXIga2V5cyA9IFtdO1xuICAgICAgZm9yICh2YXIgbmFtZSBpbiBvYmplY3QpIG93bnMob2JqZWN0LCBuYW1lKSAmJiBrZXlzLnB1c2gobmFtZSk7XG4gICAgICBpZiAoaGFzRG9udEVudW1CdWcpXG4gICAgICAgIGZvciAodmFyIGkgPSAwLCBpaSA9IGRvbnRFbnVtc0xlbmd0aDsgaWkgPiBpOyBpKyspIHtcbiAgICAgICAgICB2YXIgZG9udEVudW0gPSBkb250RW51bXNbaV07XG4gICAgICAgICAgb3ducyhvYmplY3QsIGRvbnRFbnVtKSAmJiBrZXlzLnB1c2goZG9udEVudW0pXG4gICAgICAgIH1cbiAgICAgIHJldHVybiBrZXlzXG4gICAgfVxuICB9XG4gIERhdGUubm93IHx8IChEYXRlLm5vdyA9IGZ1bmN0aW9uKCkge1xuICAgIHJldHVybiAobmV3IERhdGUpLmdldFRpbWUoKVxuICB9KTtcbiAgdmFyIHdzID0gXCJcdFxcblx1MDAwYlxcZlxcciDCoOGagOGgjuKAgOKAgeKAguKAg+KAhOKAheKAhuKAh+KAiOKAieKAiuKAr+KBn+OAgFxcdTIwMjhcXHUyMDI577u/XCI7XG4gIGlmICghU3RyaW5nLnByb3RvdHlwZS50cmltIHx8IHdzLnRyaW0oKSkge1xuICAgIHdzID0gXCJbXCIgKyB3cyArIFwiXVwiO1xuICAgIHZhciB0cmltQmVnaW5SZWdleHAgPSBSZWdFeHAoXCJeXCIgKyB3cyArIHdzICsgXCIqXCIpLFxuICAgICAgdHJpbUVuZFJlZ2V4cCA9IFJlZ0V4cCh3cyArIHdzICsgXCIqJFwiKTtcbiAgICBTdHJpbmcucHJvdG90eXBlLnRyaW0gPSBmdW5jdGlvbigpIHtcbiAgICAgIHJldHVybiAodGhpcyArIFwiXCIpLnJlcGxhY2UodHJpbUJlZ2luUmVnZXhwLCBcIlwiKS5yZXBsYWNlKHRyaW1FbmRSZWdleHAsIFwiXCIpXG4gICAgfVxuICB9XG4gIHZhciB0b09iamVjdCA9IGZ1bmN0aW9uKG8pIHtcbiAgICBpZiAobnVsbCA9PSBvKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiY2FuJ3QgY29udmVydCBcIiArIG8gKyBcIiB0byBvYmplY3RcIik7XG4gICAgcmV0dXJuIE9iamVjdChvKVxuICB9XG59KTtcbiJdLCJtYXBwaW5ncyI6IkFBQUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFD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