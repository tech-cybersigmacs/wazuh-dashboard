"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Bundle = void 0;
exports.parseBundles = parseBundles;
var _path = _interopRequireDefault(require("path"));
var _fs = _interopRequireDefault(require("fs"));
var _bundle_cache = require("./bundle_cache");
var _array_helpers = require("./array_helpers");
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
const VALID_BUNDLE_TYPES = ['plugin', 'entry'];
const DEFAULT_IMPLICIT_BUNDLE_DEPS = ['core'];
const isStringArray = input => Array.isArray(input) && input.every(x => typeof x === 'string');
class Bundle {
  constructor(spec) {
    /** Bundle type, only "plugin" is supported for now */
    _defineProperty(this, "type", void 0);
    /** Unique identifier for this bundle */
    _defineProperty(this, "id", void 0);
    /** directory names relative to the contextDir that can be imported from */
    _defineProperty(this, "publicDirNames", void 0);
    /**
     * Absolute path to the root of the bundle context (plugin directory)
     * where the entry is resolved relative to and the default output paths
     * are relative to
     */
    _defineProperty(this, "contextDir", void 0);
    /** Absolute path to the root of the whole project source, repo root */
    _defineProperty(this, "sourceRoot", void 0);
    /** Absolute path to the output directory for this bundle */
    _defineProperty(this, "outputDir", void 0);
    /** Banner that should be written to all bundle JS files */
    _defineProperty(this, "banner", void 0);
    /**
     * Absolute path to a manifest file with "requiredBundles" which will be
     * used to allow bundleRefs from this bundle to the exports of another bundle.
     * Every bundle mentioned in the `requiredBundles` must be built together.
     */
    _defineProperty(this, "manifestPath", void 0);
    _defineProperty(this, "cache", void 0);
    this.type = spec.type;
    this.id = spec.id;
    this.publicDirNames = spec.publicDirNames;
    this.contextDir = spec.contextDir;
    this.sourceRoot = spec.sourceRoot;
    this.outputDir = spec.outputDir;
    this.manifestPath = spec.manifestPath;
    this.banner = spec.banner;
    this.cache = new _bundle_cache.BundleCache(_path.default.resolve(this.outputDir, '.osd-optimizer-cache'));
  }

  /**
   * Calculate the cache key for this bundle based from current
   * mtime values.
   */
  createCacheKey(files, mtimes) {
    return {
      spec: this.toSpec(),
      mtimes: (0, _array_helpers.entriesToObject)(files.map(p => [p, mtimes.get(p)]).sort((0, _array_helpers.ascending)(e => e[0])))
    };
  }

  /**
   * Get the raw "specification" for the bundle, this object is JSON serialized
   * in the cache key, passed to worker processes so they know what bundles
   * to build, and passed to the Bundle constructor to rebuild the Bundle object.
   */
  toSpec() {
    return {
      type: this.type,
      id: this.id,
      publicDirNames: this.publicDirNames,
      contextDir: this.contextDir,
      sourceRoot: this.sourceRoot,
      outputDir: this.outputDir,
      manifestPath: this.manifestPath,
      banner: this.banner
    };
  }
  readBundleDeps() {
    if (!this.manifestPath) {
      return {
        implicit: [...DEFAULT_IMPLICIT_BUNDLE_DEPS],
        explicit: []
      };
    }
    let json;
    try {
      json = _fs.default.readFileSync(this.manifestPath, 'utf8');
    } catch (error) {
      if (error.code !== 'ENOENT') {
        throw error;
      }
      json = '{}';
    }
    let parsedManifest;
    try {
      parsedManifest = JSON.parse(json);
    } catch (error) {
      throw new Error(`unable to parse manifest at [${this.manifestPath}], error: [${error.message}]`);
    }
    if (typeof parsedManifest === 'object' && parsedManifest) {
      const explicit = parsedManifest.requiredBundles || [];
      const implicit = [...DEFAULT_IMPLICIT_BUNDLE_DEPS, ...(parsedManifest.requiredPlugins || [])];
      if (isStringArray(explicit) && isStringArray(implicit)) {
        return {
          explicit,
          implicit
        };
      }
    }
    throw new Error(`Expected "requiredBundles" and "requiredPlugins" in manifest file [${this.manifestPath}] to be arrays of strings`);
  }
}

/**
 * Parse a JSON string containing an array of BundleSpec objects into an array
 * of Bundle objects, validating everything.
 */
exports.Bundle = Bundle;
function parseBundles(json) {
  try {
    if (typeof json !== 'string') {
      throw new Error('must be a JSON string');
    }
    const specs = JSON.parse(json);
    if (!Array.isArray(specs)) {
      throw new Error('must be an array');
    }
    return specs.map(spec => {
      if (!(spec && typeof spec === 'object')) {
        throw new Error('`bundles[]` must be an object');
      }
      const {
        type
      } = spec;
      if (!(0, _array_helpers.includes)(VALID_BUNDLE_TYPES, type)) {
        throw new Error('`bundles[]` must have a valid `type`');
      }
      const {
        id
      } = spec;
      if (!(typeof id === 'string')) {
        throw new Error('`bundles[]` must have a string `id` property');
      }
      const {
        publicDirNames
      } = spec;
      if (!Array.isArray(publicDirNames) || !publicDirNames.every(d => typeof d === 'string')) {
        throw new Error('`bundles[]` must have an array of strings `publicDirNames` property');
      }
      const {
        contextDir
      } = spec;
      if (!(typeof contextDir === 'string' && _path.default.isAbsolute(contextDir))) {
        throw new Error('`bundles[]` must have an absolute path `contextDir` property');
      }
      const {
        sourceRoot
      } = spec;
      if (!(typeof sourceRoot === 'string' && _path.default.isAbsolute(sourceRoot))) {
        throw new Error('`bundles[]` must have an absolute path `sourceRoot` property');
      }
      const {
        outputDir
      } = spec;
      if (!(typeof outputDir === 'string' && _path.default.isAbsolute(outputDir))) {
        throw new Error('`bundles[]` must have an absolute path `outputDir` property');
      }
      const {
        manifestPath
      } = spec;
      if (manifestPath !== undefined) {
        if (!(typeof manifestPath === 'string' && _path.default.isAbsolute(manifestPath))) {
          throw new Error('`bundles[]` must have an absolute path `manifestPath` property');
        }
      }
      const {
        banner
      } = spec;
      if (banner !== undefined) {
        if (!(typeof banner === 'string')) {
          throw new Error('`bundles[]` must have a string `banner` property');
        }
      }
      return new Bundle({
        type,
        id,
        publicDirNames,
        contextDir,
        sourceRoot,
        outputDir,
        banner,
        manifestPath
      });
    });
  } catch (error) {
    throw new Error(`unable to parse bundles: ${error.message}`);
  }
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfcGF0aCIsIl9pbnRlcm9wUmVxdWlyZURlZmF1bHQiLCJyZXF1aXJlIiwiX2ZzIiwiX2J1bmRsZV9jYWNoZSIsIl9hcnJheV9oZWxwZXJzIiwib2JqIiwiX19lc01vZHVsZSIsImRlZmF1bHQiLCJfZGVmaW5lUHJvcGVydHkiLCJrZXkiLCJ2YWx1ZSIsIl90b1Byb3BlcnR5S2V5IiwiT2JqZWN0IiwiZGVmaW5lUHJvcGVydHkiLCJlbnVtZXJhYmxlIiwiY29uZmlndXJhYmxlIiwid3JpdGFibGUiLCJhcmciLCJfdG9QcmltaXRpdmUiLCJTdHJpbmciLCJpbnB1dCIsImhpbnQiLCJwcmltIiwiU3ltYm9sIiwidG9QcmltaXRpdmUiLCJ1bmRlZmluZWQiLCJyZXMiLCJjYWxsIiwiVHlwZUVycm9yIiwiTnVtYmVyIiwiVkFMSURfQlVORExFX1RZUEVTIiwiREVGQVVMVF9JTVBMSUNJVF9CVU5ETEVfREVQUyIsImlzU3RyaW5nQXJyYXkiLCJBcnJheSIsImlzQXJyYXkiLCJldmVyeSIsIngiLCJCdW5kbGUiLCJjb25zdHJ1Y3RvciIsInNwZWMiLCJ0eXBlIiwiaWQiLCJwdWJsaWNEaXJOYW1lcyIsImNvbnRleHREaXIiLCJzb3VyY2VSb290Iiwib3V0cHV0RGlyIiwibWFuaWZlc3RQYXRoIiwiYmFubmVyIiwiY2FjaGUiLCJCdW5kbGVDYWNoZSIsIlBhdGgiLCJyZXNvbHZlIiwiY3JlYXRlQ2FjaGVLZXkiLCJmaWxlcyIsIm10aW1lcyIsInRvU3BlYyIsImVudHJpZXNUb09iamVjdCIsIm1hcCIsInAiLCJnZXQiLCJzb3J0IiwiYXNjZW5kaW5nIiwiZSIsInJlYWRCdW5kbGVEZXBzIiwiaW1wbGljaXQiLCJleHBsaWNpdCIsImpzb24iLCJGcyIsInJlYWRGaWxlU3luYyIsImVycm9yIiwiY29kZSIsInBhcnNlZE1hbmlmZXN0IiwiSlNPTiIsInBhcnNlIiwiRXJyb3IiLCJtZXNzYWdlIiwicmVxdWlyZWRCdW5kbGVzIiwicmVxdWlyZWRQbHVnaW5zIiwiZXhwb3J0cyIsInBhcnNlQnVuZGxlcyIsInNwZWNzIiwiaW5jbHVkZXMiLCJkIiwiaXNBYnNvbHV0ZSJdLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy9jb21tb24vYnVuZGxlLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8qXG4gKiBTUERYLUxpY2Vuc2UtSWRlbnRpZmllcjogQXBhY2hlLTIuMFxuICpcbiAqIFRoZSBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycyByZXF1aXJlIGNvbnRyaWJ1dGlvbnMgbWFkZSB0b1xuICogdGhpcyBmaWxlIGJlIGxpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUtMi4wIGxpY2Vuc2Ugb3IgYVxuICogY29tcGF0aWJsZSBvcGVuIHNvdXJjZSBsaWNlbnNlLlxuICpcbiAqIEFueSBtb2RpZmljYXRpb25zIENvcHlyaWdodCBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycy4gU2VlXG4gKiBHaXRIdWIgaGlzdG9yeSBmb3IgZGV0YWlscy5cbiAqL1xuXG4vKlxuICogTGljZW5zZWQgdG8gRWxhc3RpY3NlYXJjaCBCLlYuIHVuZGVyIG9uZSBvciBtb3JlIGNvbnRyaWJ1dG9yXG4gKiBsaWNlbnNlIGFncmVlbWVudHMuIFNlZSB0aGUgTk9USUNFIGZpbGUgZGlzdHJpYnV0ZWQgd2l0aFxuICogdGhpcyB3b3JrIGZvciBhZGRpdGlvbmFsIGluZm9ybWF0aW9uIHJlZ2FyZGluZyBjb3B5cmlnaHRcbiAqIG93bmVyc2hpcC4gRWxhc3RpY3NlYXJjaCBCLlYuIGxpY2Vuc2VzIHRoaXMgZmlsZSB0byB5b3UgdW5kZXJcbiAqIHRoZSBBcGFjaGUgTGljZW5zZSwgVmVyc2lvbiAyLjAgKHRoZSBcIkxpY2Vuc2VcIik7IHlvdSBtYXlcbiAqIG5vdCB1c2UgdGhpcyBmaWxlIGV4Y2VwdCBpbiBjb21wbGlhbmNlIHdpdGggdGhlIExpY2Vuc2UuXG4gKiBZb3UgbWF5IG9idGFpbiBhIGNvcHkgb2YgdGhlIExpY2Vuc2UgYXRcbiAqXG4gKiAgICBodHRwOi8vd3d3LmFwYWNoZS5vcmcvbGljZW5zZXMvTElDRU5TRS0yLjBcbiAqXG4gKiBVbmxlc3MgcmVxdWlyZWQgYnkgYXBwbGljYWJsZSBsYXcgb3IgYWdyZWVkIHRvIGluIHdyaXRpbmcsXG4gKiBzb2Z0d2FyZSBkaXN0cmlidXRlZCB1bmRlciB0aGUgTGljZW5zZSBpcyBkaXN0cmlidXRlZCBvbiBhblxuICogXCJBUyBJU1wiIEJBU0lTLCBXSVRIT1VUIFdBUlJBTlRJRVMgT1IgQ09ORElUSU9OUyBPRiBBTllcbiAqIEtJTkQsIGVpdGhlciBleHByZXNzIG9yIGltcGxpZWQuICBTZWUgdGhlIExpY2Vuc2UgZm9yIHRoZVxuICogc3BlY2lmaWMgbGFuZ3VhZ2UgZ292ZXJuaW5nIHBlcm1pc3Npb25zIGFuZCBsaW1pdGF0aW9uc1xuICogdW5kZXIgdGhlIExpY2Vuc2UuXG4gKi9cblxuaW1wb3J0IFBhdGggZnJvbSAncGF0aCc7XG5pbXBvcnQgRnMgZnJvbSAnZnMnO1xuXG5pbXBvcnQgeyBCdW5kbGVDYWNoZSB9IGZyb20gJy4vYnVuZGxlX2NhY2hlJztcbmltcG9ydCB7IFVua25vd25WYWxzIH0gZnJvbSAnLi90c19oZWxwZXJzJztcbmltcG9ydCB7IGluY2x1ZGVzLCBhc2NlbmRpbmcsIGVudHJpZXNUb09iamVjdCB9IGZyb20gJy4vYXJyYXlfaGVscGVycyc7XG5cbmNvbnN0IFZBTElEX0JVTkRMRV9UWVBFUyA9IFsncGx1Z2luJyBhcyBjb25zdCwgJ2VudHJ5JyBhcyBjb25zdF07XG5cbmNvbnN0IERFRkFVTFRfSU1QTElDSVRfQlVORExFX0RFUFMgPSBbJ2NvcmUnXTtcblxuY29uc3QgaXNTdHJpbmdBcnJheSA9IChpbnB1dDogYW55KTogaW5wdXQgaXMgc3RyaW5nW10gPT5cbiAgQXJyYXkuaXNBcnJheShpbnB1dCkgJiYgaW5wdXQuZXZlcnkoKHgpID0+IHR5cGVvZiB4ID09PSAnc3RyaW5nJyk7XG5cbmV4cG9ydCBpbnRlcmZhY2UgQnVuZGxlU3BlYyB7XG4gIHJlYWRvbmx5IHR5cGU6IHR5cGVvZiBWQUxJRF9CVU5ETEVfVFlQRVNbMF07XG4gIC8qKiBVbmlxdWUgaWQgZm9yIHRoaXMgYnVuZGxlICovXG4gIHJlYWRvbmx5IGlkOiBzdHJpbmc7XG4gIC8qKiBkaXJlY3RvcnkgbmFtZXMgcmVsYXRpdmUgdG8gdGhlIGNvbnRleHREaXIgdGhhdCBjYW4gYmUgaW1wb3J0ZWQgZnJvbSAqL1xuICByZWFkb25seSBwdWJsaWNEaXJOYW1lczogc3RyaW5nW107XG4gIC8qKiBBYnNvbHV0ZSBwYXRoIHRvIHRoZSBwbHVnaW4gc291cmNlIGRpcmVjdG9yeSAqL1xuICByZWFkb25seSBjb250ZXh0RGlyOiBzdHJpbmc7XG4gIC8qKiBBYnNvbHV0ZSBwYXRoIHRvIHRoZSByb290IG9mIHRoZSByZXBvc2l0b3J5ICovXG4gIHJlYWRvbmx5IHNvdXJjZVJvb3Q6IHN0cmluZztcbiAgLyoqIEFic29sdXRlIHBhdGggdG8gdGhlIGRpcmVjdG9yeSB3aGVyZSBvdXRwdXQgc2hvdWxkIGJlIHdyaXR0ZW4gKi9cbiAgcmVhZG9ubHkgb3V0cHV0RGlyOiBzdHJpbmc7XG4gIC8qKiBCYW5uZXIgdGhhdCBzaG91bGQgYmUgd3JpdHRlbiB0byBhbGwgYnVuZGxlIEpTIGZpbGVzICovXG4gIHJlYWRvbmx5IGJhbm5lcj86IHN0cmluZztcbiAgLyoqIEFic29sdXRlIHBhdGggdG8gYSBvcGVuc2VhcmNoX2Rhc2hib2FyZHMuanNvbiBtYW5pZmVzdCBmaWxlLCBpZiBvbWl0dGVkIHdlIGFzc3VtZSB0aGVyZSBhcmUgbm90IGRlcGVuZGVuaWNlcyAqL1xuICByZWFkb25seSBtYW5pZmVzdFBhdGg/OiBzdHJpbmc7XG59XG5cbmV4cG9ydCBjbGFzcyBCdW5kbGUge1xuICAvKiogQnVuZGxlIHR5cGUsIG9ubHkgXCJwbHVnaW5cIiBpcyBzdXBwb3J0ZWQgZm9yIG5vdyAqL1xuICBwdWJsaWMgcmVhZG9ubHkgdHlwZTogQnVuZGxlU3BlY1sndHlwZSddO1xuICAvKiogVW5pcXVlIGlkZW50aWZpZXIgZm9yIHRoaXMgYnVuZGxlICovXG4gIHB1YmxpYyByZWFkb25seSBpZDogQnVuZGxlU3BlY1snaWQnXTtcbiAgLyoqIGRpcmVjdG9yeSBuYW1lcyByZWxhdGl2ZSB0byB0aGUgY29udGV4dERpciB0aGF0IGNhbiBiZSBpbXBvcnRlZCBmcm9tICovXG4gIHB1YmxpYyByZWFkb25seSBwdWJsaWNEaXJOYW1lczogQnVuZGxlU3BlY1sncHVibGljRGlyTmFtZXMnXTtcbiAgLyoqXG4gICAqIEFic29sdXRlIHBhdGggdG8gdGhlIHJvb3Qgb2YgdGhlIGJ1bmRsZSBjb250ZXh0IChwbHVnaW4gZGlyZWN0b3J5KVxuICAgKiB3aGVyZSB0aGUgZW50cnkgaXMgcmVzb2x2ZWQgcmVsYXRpdmUgdG8gYW5kIHRoZSBkZWZhdWx0IG91dHB1dCBwYXRoc1xuICAgKiBhcmUgcmVsYXRpdmUgdG9cbiAgICovXG4gIHB1YmxpYyByZWFkb25seSBjb250ZXh0RGlyOiBCdW5kbGVTcGVjWydjb250ZXh0RGlyJ107XG4gIC8qKiBBYnNvbHV0ZSBwYXRoIHRvIHRoZSByb290IG9mIHRoZSB3aG9sZSBwcm9qZWN0IHNvdXJjZSwgcmVwbyByb290ICovXG4gIHB1YmxpYyByZWFkb25seSBzb3VyY2VSb290OiBCdW5kbGVTcGVjWydzb3VyY2VSb290J107XG4gIC8qKiBBYnNvbHV0ZSBwYXRoIHRvIHRoZSBvdXRwdXQgZGlyZWN0b3J5IGZvciB0aGlzIGJ1bmRsZSAqL1xuICBwdWJsaWMgcmVhZG9ubHkgb3V0cHV0RGlyOiBCdW5kbGVTcGVjWydvdXRwdXREaXInXTtcbiAgLyoqIEJhbm5lciB0aGF0IHNob3VsZCBiZSB3cml0dGVuIHRvIGFsbCBidW5kbGUgSlMgZmlsZXMgKi9cbiAgcHVibGljIHJlYWRvbmx5IGJhbm5lcjogQnVuZGxlU3BlY1snYmFubmVyJ107XG4gIC8qKlxuICAgKiBBYnNvbHV0ZSBwYXRoIHRvIGEgbWFuaWZlc3QgZmlsZSB3aXRoIFwicmVxdWlyZWRCdW5kbGVzXCIgd2hpY2ggd2lsbCBiZVxuICAgKiB1c2VkIHRvIGFsbG93IGJ1bmRsZVJlZnMgZnJvbSB0aGlzIGJ1bmRsZSB0byB0aGUgZXhwb3J0cyBvZiBhbm90aGVyIGJ1bmRsZS5cbiAgICogRXZlcnkgYnVuZGxlIG1lbnRpb25lZCBpbiB0aGUgYHJlcXVpcmVkQnVuZGxlc2AgbXVzdCBiZSBidWlsdCB0b2dldGhlci5cbiAgICovXG4gIHB1YmxpYyByZWFkb25seSBtYW5pZmVzdFBhdGg6IEJ1bmRsZVNwZWNbJ21hbmlmZXN0UGF0aCddO1xuXG4gIHB1YmxpYyByZWFkb25seSBjYWNoZTogQnVuZGxlQ2FjaGU7XG5cbiAgY29uc3RydWN0b3Ioc3BlYzogQnVuZGxlU3BlYykge1xuICAgIHRoaXMudHlwZSA9IHNwZWMudHlwZTtcbiAgICB0aGlzLmlkID0gc3BlYy5pZDtcbiAgICB0aGlzLnB1YmxpY0Rpck5hbWVzID0gc3BlYy5wdWJsaWNEaXJOYW1lcztcbiAgICB0aGlzLmNvbnRleHREaXIgPSBzcGVjLmNvbnRleHREaXI7XG4gICAgdGhpcy5zb3VyY2VSb290ID0gc3BlYy5zb3VyY2VSb290O1xuICAgIHRoaXMub3V0cHV0RGlyID0gc3BlYy5vdXRwdXREaXI7XG4gICAgdGhpcy5tYW5pZmVzdFBhdGggPSBzcGVjLm1hbmlmZXN0UGF0aDtcbiAgICB0aGlzLmJhbm5lciA9IHNwZWMuYmFubmVyO1xuXG4gICAgdGhpcy5jYWNoZSA9IG5ldyBCdW5kbGVDYWNoZShQYXRoLnJlc29sdmUodGhpcy5vdXRwdXREaXIsICcub3NkLW9wdGltaXplci1jYWNoZScpKTtcbiAgfVxuXG4gIC8qKlxuICAgKiBDYWxjdWxhdGUgdGhlIGNhY2hlIGtleSBmb3IgdGhpcyBidW5kbGUgYmFzZWQgZnJvbSBjdXJyZW50XG4gICAqIG10aW1lIHZhbHVlcy5cbiAgICovXG4gIGNyZWF0ZUNhY2hlS2V5KGZpbGVzOiBzdHJpbmdbXSwgbXRpbWVzOiBNYXA8c3RyaW5nLCBudW1iZXIgfCB1bmRlZmluZWQ+KTogdW5rbm93biB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNwZWM6IHRoaXMudG9TcGVjKCksXG4gICAgICBtdGltZXM6IGVudHJpZXNUb09iamVjdChcbiAgICAgICAgZmlsZXMubWFwKChwKSA9PiBbcCwgbXRpbWVzLmdldChwKV0gYXMgY29uc3QpLnNvcnQoYXNjZW5kaW5nKChlKSA9PiBlWzBdKSlcbiAgICAgICksXG4gICAgfTtcbiAgfVxuXG4gIC8qKlxuICAgKiBHZXQgdGhlIHJhdyBcInNwZWNpZmljYXRpb25cIiBmb3IgdGhlIGJ1bmRsZSwgdGhpcyBvYmplY3QgaXMgSlNPTiBzZXJpYWxpemVkXG4gICAqIGluIHRoZSBjYWNoZSBrZXksIHBhc3NlZCB0byB3b3JrZXIgcHJvY2Vzc2VzIHNvIHRoZXkga25vdyB3aGF0IGJ1bmRsZXNcbiAgICogdG8gYnVpbGQsIGFuZCBwYXNzZWQgdG8gdGhlIEJ1bmRsZSBjb25zdHJ1Y3RvciB0byByZWJ1aWxkIHRoZSBCdW5kbGUgb2JqZWN0LlxuICAgKi9cbiAgdG9TcGVjKCk6IEJ1bmRsZVNwZWMge1xuICAgIHJldHVybiB7XG4gICAgICB0eXBlOiB0aGlzLnR5cGUsXG4gICAgICBpZDogdGhpcy5pZCxcbiAgICAgIHB1YmxpY0Rpck5hbWVzOiB0aGlzLnB1YmxpY0Rpck5hbWVzLFxuICAgICAgY29udGV4dERpcjogdGhpcy5jb250ZXh0RGlyLFxuICAgICAgc291cmNlUm9vdDogdGhpcy5zb3VyY2VSb290LFxuICAgICAgb3V0cHV0RGlyOiB0aGlzLm91dHB1dERpcixcbiAgICAgIG1hbmlmZXN0UGF0aDogdGhpcy5tYW5pZmVzdFBhdGgsXG4gICAgICBiYW5uZXI6IHRoaXMuYmFubmVyLFxuICAgIH07XG4gIH1cblxuICByZWFkQnVuZGxlRGVwcygpOiB7IGltcGxpY2l0OiBzdHJpbmdbXTsgZXhwbGljaXQ6IHN0cmluZ1tdIH0ge1xuICAgIGlmICghdGhpcy5tYW5pZmVzdFBhdGgpIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIGltcGxpY2l0OiBbLi4uREVGQVVMVF9JTVBMSUNJVF9CVU5ETEVfREVQU10sXG4gICAgICAgIGV4cGxpY2l0OiBbXSxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgbGV0IGpzb246IHN0cmluZztcbiAgICB0cnkge1xuICAgICAganNvbiA9IEZzLnJlYWRGaWxlU3luYyh0aGlzLm1hbmlmZXN0UGF0aCwgJ3V0ZjgnKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgaWYgKGVycm9yLmNvZGUgIT09ICdFTk9FTlQnKSB7XG4gICAgICAgIHRocm93IGVycm9yO1xuICAgICAgfVxuXG4gICAgICBqc29uID0gJ3t9JztcbiAgICB9XG5cbiAgICBsZXQgcGFyc2VkTWFuaWZlc3Q6IHsgcmVxdWlyZWRQbHVnaW5zPzogc3RyaW5nW107IHJlcXVpcmVkQnVuZGxlcz86IHN0cmluZ1tdIH07XG4gICAgdHJ5IHtcbiAgICAgIHBhcnNlZE1hbmlmZXN0ID0gSlNPTi5wYXJzZShqc29uKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKFxuICAgICAgICBgdW5hYmxlIHRvIHBhcnNlIG1hbmlmZXN0IGF0IFske3RoaXMubWFuaWZlc3RQYXRofV0sIGVycm9yOiBbJHtlcnJvci5tZXNzYWdlfV1gXG4gICAgICApO1xuICAgIH1cblxuICAgIGlmICh0eXBlb2YgcGFyc2VkTWFuaWZlc3QgPT09ICdvYmplY3QnICYmIHBhcnNlZE1hbmlmZXN0KSB7XG4gICAgICBjb25zdCBleHBsaWNpdCA9IHBhcnNlZE1hbmlmZXN0LnJlcXVpcmVkQnVuZGxlcyB8fCBbXTtcbiAgICAgIGNvbnN0IGltcGxpY2l0ID0gWy4uLkRFRkFVTFRfSU1QTElDSVRfQlVORExFX0RFUFMsIC4uLihwYXJzZWRNYW5pZmVzdC5yZXF1aXJlZFBsdWdpbnMgfHwgW10pXTtcblxuICAgICAgaWYgKGlzU3RyaW5nQXJyYXkoZXhwbGljaXQpICYmIGlzU3RyaW5nQXJyYXkoaW1wbGljaXQpKSB7XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgZXhwbGljaXQsXG4gICAgICAgICAgaW1wbGljaXQsXG4gICAgICAgIH07XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhyb3cgbmV3IEVycm9yKFxuICAgICAgYEV4cGVjdGVkIFwicmVxdWlyZWRCdW5kbGVzXCIgYW5kIFwicmVxdWlyZWRQbHVnaW5zXCIgaW4gbWFuaWZlc3QgZmlsZSBbJHt0aGlzLm1hbmlmZXN0UGF0aH1dIHRvIGJlIGFycmF5cyBvZiBzdHJpbmdzYFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBQYXJzZSBhIEpTT04gc3RyaW5nIGNvbnRhaW5pbmcgYW4gYXJyYXkgb2YgQnVuZGxlU3BlYyBvYmplY3RzIGludG8gYW4gYXJyYXlcbiAqIG9mIEJ1bmRsZSBvYmplY3RzLCB2YWxpZGF0aW5nIGV2ZXJ5dGhpbmcuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBwYXJzZUJ1bmRsZXMoanNvbjogc3RyaW5nKSB7XG4gIHRyeSB7XG4gICAgaWYgKHR5cGVvZiBqc29uICE9PSAnc3RyaW5nJykge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKCdtdXN0IGJlIGEgSlNPTiBzdHJpbmcnKTtcbiAgICB9XG5cbiAgICBjb25zdCBzcGVjczogQXJyYXk8VW5rbm93blZhbHM8QnVuZGxlU3BlYz4+ID0gSlNPTi5wYXJzZShqc29uKTtcblxuICAgIGlmICghQXJyYXkuaXNBcnJheShzcGVjcykpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcignbXVzdCBiZSBhbiBhcnJheScpO1xuICAgIH1cblxuICAgIHJldHVybiBzcGVjcy5tYXAoXG4gICAgICAoc3BlYzogVW5rbm93blZhbHM8QnVuZGxlU3BlYz4pOiBCdW5kbGUgPT4ge1xuICAgICAgICBpZiAoIShzcGVjICYmIHR5cGVvZiBzcGVjID09PSAnb2JqZWN0JykpIHtcbiAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ2BidW5kbGVzW11gIG11c3QgYmUgYW4gb2JqZWN0Jyk7XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCB7IHR5cGUgfSA9IHNwZWM7XG4gICAgICAgIGlmICghaW5jbHVkZXMoVkFMSURfQlVORExFX1RZUEVTLCB0eXBlKSkge1xuICAgICAgICAgIHRocm93IG5ldyBFcnJvcignYGJ1bmRsZXNbXWAgbXVzdCBoYXZlIGEgdmFsaWQgYHR5cGVgJyk7XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCB7IGlkIH0gPSBzcGVjO1xuICAgICAgICBpZiAoISh0eXBlb2YgaWQgPT09ICdzdHJpbmcnKSkge1xuICAgICAgICAgIHRocm93IG5ldyBFcnJvcignYGJ1bmRsZXNbXWAgbXVzdCBoYXZlIGEgc3RyaW5nIGBpZGAgcHJvcGVydHknKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IHsgcHVibGljRGlyTmFtZXMgfSA9IHNwZWM7XG4gICAgICAgIGlmICghQXJyYXkuaXNBcnJheShwdWJsaWNEaXJOYW1lcykgfHwgIXB1YmxpY0Rpck5hbWVzLmV2ZXJ5KChkKSA9PiB0eXBlb2YgZCA9PT0gJ3N0cmluZycpKSB7XG4gICAgICAgICAgdGhyb3cgbmV3IEVycm9yKCdgYnVuZGxlc1tdYCBtdXN0IGhhdmUgYW4gYXJyYXkgb2Ygc3RyaW5ncyBgcHVibGljRGlyTmFtZXNgIHByb3BlcnR5Jyk7XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCB7IGNvbnRleHREaXIgfSA9IHNwZWM7XG4gICAgICAgIGlmICghKHR5cGVvZiBjb250ZXh0RGlyID09PSAnc3RyaW5nJyAmJiBQYXRoLmlzQWJzb2x1dGUoY29udGV4dERpcikpKSB7XG4gICAgICAgICAgdGhyb3cgbmV3IEVycm9yKCdgYnVuZGxlc1tdYCBtdXN0IGhhdmUgYW4gYWJzb2x1dGUgcGF0aCBgY29udGV4dERpcmAgcHJvcGVydHknKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IHsgc291cmNlUm9vdCB9ID0gc3BlYztcbiAgICAgICAgaWYgKCEodHlwZW9mIHNvdXJjZVJvb3QgPT09ICdzdHJpbmcnICYmIFBhdGguaXNBYnNvbHV0ZShzb3VyY2VSb290KSkpIHtcbiAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ2BidW5kbGVzW11gIG11c3QgaGF2ZSBhbiBhYnNvbHV0ZSBwYXRoIGBzb3VyY2VSb290YCBwcm9wZXJ0eScpO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgeyBvdXRwdXREaXIgfSA9IHNwZWM7XG4gICAgICAgIGlmICghKHR5cGVvZiBvdXRwdXREaXIgPT09ICdzdHJpbmcnICYmIFBhdGguaXNBYnNvbHV0ZShvdXRwdXREaXIpKSkge1xuICAgICAgICAgIHRocm93IG5ldyBFcnJvcignYGJ1bmRsZXNbXWAgbXVzdCBoYXZlIGFuIGFic29sdXRlIHBhdGggYG91dHB1dERpcmAgcHJvcGVydHknKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IHsgbWFuaWZlc3RQYXRoIH0gPSBzcGVjO1xuICAgICAgICBpZiAobWFuaWZlc3RQYXRoICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICBpZiAoISh0eXBlb2YgbWFuaWZlc3RQYXRoID09PSAnc3RyaW5nJyAmJiBQYXRoLmlzQWJzb2x1dGUobWFuaWZlc3RQYXRoKSkpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcignYGJ1bmRsZXNbXWAgbXVzdCBoYXZlIGFuIGFic29sdXRlIHBhdGggYG1hbmlmZXN0UGF0aGAgcHJvcGVydHknKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCB7IGJhbm5lciB9ID0gc3BlYztcbiAgICAgICAgaWYgKGJhbm5lciAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgaWYgKCEodHlwZW9mIGJhbm5lciA9PT0gJ3N0cmluZycpKSB7XG4gICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ2BidW5kbGVzW11gIG11c3QgaGF2ZSBhIHN0cmluZyBgYmFubmVyYCBwcm9wZXJ0eScpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBuZXcgQnVuZGxlKHtcbiAgICAgICAgICB0eXBlLFxuICAgICAgICAgIGlkLFxuICAgICAgICAgIHB1YmxpY0Rpck5hbWVzLFxuICAgICAgICAgIGNvbnRleHREaXIsXG4gICAgICAgICAgc291cmNlUm9vdCxcbiAgICAgICAgICBvdXRwdXREaXIsXG4gICAgICAgICAgYmFubmVyLFxuICAgICAgICAgIG1hbmlmZXN0UGF0aCxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgKTtcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoYHVuYWJsZSB0byBwYXJzZSBidW5kbGVzOiAke2Vycm9yLm1lc3NhZ2V9YCk7XG4gIH1cbn1cbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQThCQSxJQUFBQSxLQUFBLEdBQUFDLHNCQUFBLENBQUFDLE9BQUE7QUFDQSxJQUFBQyxHQUFBLEdBQUFGLHNCQUFBLENBQUFDLE9BQUE7QUFFQSxJQUFBRSxhQUFBLEdBQUFGLE9BQUE7QUFFQSxJQUFBRyxjQUFBLEdBQUFILE9BQUE7QUFBdUUsU0FBQUQsdUJBQUFLLEdBQUEsV0FBQUEsR0FBQSxJQUFBQSxHQUFBLENBQUFDLFVBQUEsR0FBQUQsR0FBQSxLQUFBRSxPQUFBLEVBQUFGLEdBQUE7QUFBQSxTQUFBRyxnQkFBQUgsR0FBQSxFQUFBSSxHQUFBLEVBQUFDLEtBQUEsSUFBQUQsR0FBQSxHQUFBRSxjQUFBLENBQUFGLEdBQUEsT0FBQUEsR0FBQSxJQUFBSixHQUFBLElBQUFPLE1BQUEsQ0FBQUMsY0FBQSxDQUFBUixHQUFBLEVBQUFJLEdBQUEsSUFBQUMsS0FBQSxFQUFBQSxLQUFBLEVBQUFJLFVBQUEsUUFBQUMsWUFBQSxRQUFBQyxRQUFBLG9CQUFBWCxHQUFBLENBQUFJLEdBQUEsSUFBQUMsS0FBQSxXQUFBTCxHQUFBO0FBQUEsU0FBQU0sZUFBQU0sR0FBQSxRQUFBUixHQUFBLEdBQUFTLFlBQUEsQ0FBQUQsR0FBQSwyQkFBQVIsR0FBQSxnQkFBQUEsR0FBQSxHQUFBVSxNQUFBLENBQUFWLEdBQUE7QUFBQSxTQUFBUyxhQUFBRSxLQUFBLEVBQUFDLElBQUEsZUFBQUQsS0FBQSxpQkFBQUEsS0FBQSxrQkFBQUEsS0FBQSxNQUFBRSxJQUFBLEdBQUFGLEtBQUEsQ0FBQUcsTUFBQSxDQUFBQyxXQUFBLE9BQUFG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