"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ReportStorageManager = void 0;
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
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

class ReportStorageManager {
  constructor(storageKey, storage) {
    _defineProperty(this, "storageKey", void 0);
    _defineProperty(this, "storage", void 0);
    this.storageKey = storageKey;
    this.storage = storage;
  }
  get() {
    if (!this.storage) return;
    return this.storage.get(this.storageKey);
  }
  store(report) {
    if (!this.storage) return;
    this.storage.set(this.storageKey, report);
  }
}
exports.ReportStorageManager = ReportStorageManager;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJSZXBvcnRTdG9yYWdlTWFuYWdlciIsImNvbnN0cnVjdG9yIiwic3RvcmFnZUtleSIsInN0b3JhZ2UiLCJfZGVmaW5lUHJvcGVydHkiLCJnZXQiLCJzdG9yZSIsInJlcG9ydCIsInNldCIsImV4cG9ydHMiXSwic291cmNlcyI6WyIuLi8uLi9zcmMvc3RvcmFnZS50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbmltcG9ydCB7IFJlcG9ydCB9IGZyb20gJy4vcmVwb3J0JztcblxuZXhwb3J0IGludGVyZmFjZSBTdG9yYWdlPFQgPSBhbnksIFMgPSB2b2lkPiB7XG4gIGdldDogKGtleTogc3RyaW5nKSA9PiBUIHwgbnVsbDtcbiAgc2V0OiAoa2V5OiBzdHJpbmcsIHZhbHVlOiBUKSA9PiBTO1xuICByZW1vdmU6IChrZXk6IHN0cmluZykgPT4gVCB8IG51bGw7XG4gIGNsZWFyOiAoKSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgUmVwb3J0U3RvcmFnZU1hbmFnZXIge1xuICBzdG9yYWdlS2V5OiBzdHJpbmc7XG4gIHByaXZhdGUgc3RvcmFnZT86IFN0b3JhZ2U7XG4gIGNvbnN0cnVjdG9yKHN0b3JhZ2VLZXk6IHN0cmluZywgc3RvcmFnZT86IFN0b3JhZ2UpIHtcbiAgICB0aGlzLnN0b3JhZ2VLZXkgPSBzdG9yYWdlS2V5O1xuICAgIHRoaXMuc3RvcmFnZSA9IHN0b3JhZ2U7XG4gIH1cbiAgcHVibGljIGdldCgpOiBSZXBvcnQgfCB1bmRlZmluZWQge1xuICAgIGlmICghdGhpcy5zdG9yYWdlKSByZXR1cm47XG4gICAgcmV0dXJuIHRoaXMuc3RvcmFnZS5nZXQodGhpcy5zdG9yYWdlS2V5KTtcbiAgfVxuICBwdWJsaWMgc3RvcmUocmVwb3J0OiBSZXBvcnQpIHtcbiAgICBpZiAoIXRoaXMuc3RvcmFnZSkgcmV0dXJuO1xuICAgIHRoaXMuc3RvcmFnZS5zZXQodGhpcy5zdG9yYWdlS2V5LCByZXBvcnQpO1xuICB9XG59XG4iXSwibWFwcGluZ3MiOiI7Ozs7Ozs7OztBQUFBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFXTyxNQUFNQSxvQkFBb0IsQ0FBQztFQUdoQ0MsV0FBV0EsQ0FBQ0MsVUFBa0IsRUFBRUMsT0FBaUIsRUFBRTtJQUFBQyxlQUFBO0lBQUFBLGVBQUE7SUFDakQsSUFBSSxDQUFDRixVQUFVLEdBQUdBLFVBQVU7SUFDNUIsSUFBSSxDQUFDQyxPQUFPLEdBQUdBLE9BQU87RUFDeEI7RUFDT0UsR0FBR0EsQ0FBQSxFQUF1QjtJQUMvQixJQUFJLENBQUMsSUFBSSxDQUFDRixPQUFPLEVBQUU7SUFDbkIsT0FBTyxJQUFJLENBQUNBLE9BQU8sQ0FBQ0UsR0FBRyxDQUFDLElBQUksQ0FBQ0gsVUFBVSxDQUFDO0VBQzFDO0VBQ09JLEtBQUtBLENBQUNDLE1BQWMsRUFBRTtJQUMzQixJQUFJLENBQUMsSUFBSSxDQUFDSixPQUFPLEVBQUU7SUFDbkIsSUFBSSxDQUFDQSxPQUFPLENBQUNLLEdBQUcsQ0FBQyxJQUFJLENBQUNOLFVBQVUsRUFBRUssTUFBTSxDQUFDO0VBQzNDO0FBQ0Y7QUFBQ0UsT0FBQSxDQUFBVCxvQkFBQSxHQUFBQSxvQkFBQSJ9