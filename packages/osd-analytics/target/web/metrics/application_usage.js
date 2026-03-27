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

import moment from 'moment-timezone';
import { METRIC_TYPE } from './';
export class ApplicationUsage {
  constructor() {
    _defineProperty(this, "currentUsage", void 0);
  }
  start() {
    // Count any clicks and assign it to the current app
    if (window) window.addEventListener('click', () => this.currentUsage && this.currentUsage.numberOfClicks++);
  }
  appChanged(appId) {
    const currentUsage = this.currentUsage;
    if (appId) {
      this.currentUsage = {
        type: METRIC_TYPE.APPLICATION_USAGE,
        appId,
        startTime: moment(),
        numberOfClicks: 0
      };
    } else {
      this.currentUsage = void 0;
    }
    return currentUsage;
  }
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJtb21lbnQiLCJNRVRSSUNfVFlQRSIsIkFwcGxpY2F0aW9uVXNhZ2UiLCJjb25zdHJ1Y3RvciIsIl9kZWZpbmVQcm9wZXJ0eSIsInN0YXJ0Iiwid2luZG93IiwiYWRkRXZlbnRMaXN0ZW5lciIsImN1cnJlbnRVc2FnZSIsIm51bWJlck9mQ2xpY2tzIiwiYXBwQ2hhbmdlZCIsImFwcElkIiwidHlwZSIsIkFQUExJQ0FUSU9OX1VTQUdFIiwic3RhcnRUaW1lIl0sInNvdXJjZXMiOlsiLi4vLi4vLi4vc3JjL21ldHJpY3MvYXBwbGljYXRpb25fdXNhZ2UudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG5pbXBvcnQgbW9tZW50LCB7IE1vbWVudCB9IGZyb20gJ21vbWVudC10aW1lem9uZSc7XG5pbXBvcnQgeyBNRVRSSUNfVFlQRSB9IGZyb20gJy4vJztcblxuZXhwb3J0IGludGVyZmFjZSBBcHBsaWNhdGlvblVzYWdlQ3VycmVudCB7XG4gIHR5cGU6IE1FVFJJQ19UWVBFLkFQUExJQ0FUSU9OX1VTQUdFO1xuICBhcHBJZDogc3RyaW5nO1xuICBzdGFydFRpbWU6IE1vbWVudDtcbiAgbnVtYmVyT2ZDbGlja3M6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIEFwcGxpY2F0aW9uVXNhZ2Uge1xuICBwcml2YXRlIGN1cnJlbnRVc2FnZT86IEFwcGxpY2F0aW9uVXNhZ2VDdXJyZW50O1xuXG4gIHB1YmxpYyBzdGFydCgpIHtcbiAgICAvLyBDb3VudCBhbnkgY2xpY2tzIGFuZCBhc3NpZ24gaXQgdG8gdGhlIGN1cnJlbnQgYXBwXG4gICAgaWYgKHdpbmRvdylcbiAgICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKFxuICAgICAgICAnY2xpY2snLFxuICAgICAgICAoKSA9PiB0aGlzLmN1cnJlbnRVc2FnZSAmJiB0aGlzLmN1cnJlbnRVc2FnZS5udW1iZXJPZkNsaWNrcysrXG4gICAgICApO1xuICB9XG5cbiAgcHVibGljIGFwcENoYW5nZWQoYXBwSWQ/OiBzdHJpbmcpIHtcbiAgICBjb25zdCBjdXJyZW50VXNhZ2UgPSB0aGlzLmN1cnJlbnRVc2FnZTtcblxuICAgIGlmIChhcHBJZCkge1xuICAgICAgdGhpcy5jdXJyZW50VXNhZ2UgPSB7XG4gICAgICAgIHR5cGU6IE1FVFJJQ19UWVBFLkFQUExJQ0FUSU9OX1VTQUdFLFxuICAgICAgICBhcHBJZCxcbiAgICAgICAgc3RhcnRUaW1lOiBtb21lbnQoKSxcbiAgICAgICAgbnVtYmVyT2ZDbGlja3M6IDAsXG4gICAgICB9O1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmN1cnJlbnRVc2FnZSA9IHZvaWQgMDtcbiAgICB9XG4gICAgcmV0dXJuIGN1cnJlbnRVc2FnZTtcbiAgfVxufVxuIl0sIm1hcHBpbmdzIjoiOzs7QUFBQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUEsT0FBT0EsTUFBTSxNQUFrQixpQkFBaUI7QUFDaEQsU0FBU0MsV0FBVyxRQUFRLElBQUk7QUFTaEMsT0FBTyxNQUFNQyxnQkFBZ0IsQ0FBQztFQUFBQyxZQUFBO0lBQUFDLGVBQUE7RUFBQTtFQUdyQkMsS0FBS0EsQ0FBQSxFQUFHO0lBQ2I7SUFDQSxJQUFJQyxNQUFNLEVBQ1JBLE1BQU0sQ0FBQ0MsZ0JBQWdCLENBQ3JCLE9BQU8sRUFDUCxNQUFNLElBQUksQ0FBQ0MsWUFBWSxJQUFJLElBQUksQ0FBQ0EsWUFBWSxDQUFDQyxjQUFjLEVBQzdELENBQUM7RUFDTDtFQUVPQyxVQUFVQSxDQUFDQyxLQUFjLEVBQUU7SUFDaEMsTUFBTUgsWUFBWSxHQUFHLElBQUksQ0FBQ0EsWUFBWTtJQUV0QyxJQUFJRyxLQUFLLEVBQUU7TUFDVCxJQUFJLENBQUNILFlBQVksR0FBRztRQUNsQkksSUFBSSxFQUFFWCxXQUFXLENBQUNZLGlCQUFpQjtRQUNuQ0YsS0FBSztRQUNMRyxTQUFTLEVBQUVkLE1BQU0sQ0FBQyxDQUFDO1FBQ25CUyxjQUFjLEVBQUU7TUFDbEIsQ0FBQztJQUNILENBQUMsTUFBTTtNQUNMLElBQUksQ0FBQ0QsWUFBWSxHQUFHLEtBQUssQ0FBQztJQUM1QjtJQUNBLE9BQU9BLFlBQVk7RUFDckI7QUFDRiJ9