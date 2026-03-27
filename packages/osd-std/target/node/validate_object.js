"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.validateObject = validateObject;
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */

// we have to do Object.prototype.hasOwnProperty because when you create an object using
// Object.create(null), and I assume other methods, you get an object without a prototype,
// so you can't use current.hasOwnProperty
const hasOwnProperty = (obj, property) => Object.prototype.hasOwnProperty.call(obj, property);
const isObject = obj => typeof obj === 'object' && obj !== null;

// we're using a stack instead of recursion so we aren't limited by the call stack
function validateObject(obj) {
  if (!isObject(obj)) {
    return;
  }
  const stack = [{
    value: obj,
    previousKey: null
  }];
  const seen = new WeakSet([obj]);
  while (stack.length > 0) {
    const {
      value,
      previousKey
    } = stack.pop();
    if (!isObject(value)) {
      continue;
    }
    if (hasOwnProperty(value, '__proto__')) {
      throw new Error(`'__proto__' is an invalid key`);
    }
    if (hasOwnProperty(value, 'prototype') && previousKey === 'constructor') {
      throw new Error(`'constructor.prototype' is an invalid key`);
    }

    // iterating backwards through an array is reportedly more performant
    const entries = Object.entries(value);
    for (let i = entries.length - 1; i >= 0; --i) {
      const [key, childValue] = entries[i];
      if (isObject(childValue)) {
        if (seen.has(childValue)) {
          throw new Error('circular reference detected');
        }
        seen.add(childValue);
      }
      stack.push({
        value: childValue,
        previousKey: key
      });
    }
  }
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJoYXNPd25Qcm9wZXJ0eSIsIm9iaiIsInByb3BlcnR5IiwiT2JqZWN0IiwicHJvdG90eXBlIiwiY2FsbCIsImlzT2JqZWN0IiwidmFsaWRhdGVPYmplY3QiLCJzdGFjayIsInZhbHVlIiwicHJldmlvdXNLZXkiLCJzZWVuIiwiV2Vha1NldCIsImxlbmd0aCIsInBvcCIsIkVycm9yIiwiZW50cmllcyIsImkiLCJrZXkiLCJjaGlsZFZhbHVlIiwiaGFzIiwiYWRkIiwicHVzaCJdLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy92YWxpZGF0ZV9vYmplY3QudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIENvcHlyaWdodCBPcGVuU2VhcmNoIENvbnRyaWJ1dG9yc1xuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqL1xuXG5pbnRlcmZhY2UgU3RhY2tJdGVtIHtcbiAgdmFsdWU6IGFueTtcbiAgcHJldmlvdXNLZXk6IHN0cmluZyB8IG51bGw7XG59XG5cbi8vIHdlIGhhdmUgdG8gZG8gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eSBiZWNhdXNlIHdoZW4geW91IGNyZWF0ZSBhbiBvYmplY3QgdXNpbmdcbi8vIE9iamVjdC5jcmVhdGUobnVsbCksIGFuZCBJIGFzc3VtZSBvdGhlciBtZXRob2RzLCB5b3UgZ2V0IGFuIG9iamVjdCB3aXRob3V0IGEgcHJvdG90eXBlLFxuLy8gc28geW91IGNhbid0IHVzZSBjdXJyZW50Lmhhc093blByb3BlcnR5XG5jb25zdCBoYXNPd25Qcm9wZXJ0eSA9IChvYmo6IGFueSwgcHJvcGVydHk6IHN0cmluZykgPT5cbiAgT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iaiwgcHJvcGVydHkpO1xuXG5jb25zdCBpc09iamVjdCA9IChvYmo6IGFueSkgPT4gdHlwZW9mIG9iaiA9PT0gJ29iamVjdCcgJiYgb2JqICE9PSBudWxsO1xuXG4vLyB3ZSdyZSB1c2luZyBhIHN0YWNrIGluc3RlYWQgb2YgcmVjdXJzaW9uIHNvIHdlIGFyZW4ndCBsaW1pdGVkIGJ5IHRoZSBjYWxsIHN0YWNrXG5leHBvcnQgZnVuY3Rpb24gdmFsaWRhdGVPYmplY3Qob2JqOiBhbnkpIHtcbiAgaWYgKCFpc09iamVjdChvYmopKSB7XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgY29uc3Qgc3RhY2s6IFN0YWNrSXRlbVtdID0gW1xuICAgIHtcbiAgICAgIHZhbHVlOiBvYmosXG4gICAgICBwcmV2aW91c0tleTogbnVsbCxcbiAgICB9LFxuICBdO1xuICBjb25zdCBzZWVuID0gbmV3IFdlYWtTZXQoW29ial0pO1xuXG4gIHdoaWxlIChzdGFjay5sZW5ndGggPiAwKSB7XG4gICAgY29uc3QgeyB2YWx1ZSwgcHJldmlvdXNLZXkgfSA9IHN0YWNrLnBvcCgpITtcblxuICAgIGlmICghaXNPYmplY3QodmFsdWUpKSB7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG5cbiAgICBpZiAoaGFzT3duUHJvcGVydHkodmFsdWUsICdfX3Byb3RvX18nKSkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKGAnX19wcm90b19fJyBpcyBhbiBpbnZhbGlkIGtleWApO1xuICAgIH1cblxuICAgIGlmIChoYXNPd25Qcm9wZXJ0eSh2YWx1ZSwgJ3Byb3RvdHlwZScpICYmIHByZXZpb3VzS2V5ID09PSAnY29uc3RydWN0b3InKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoYCdjb25zdHJ1Y3Rvci5wcm90b3R5cGUnIGlzIGFuIGludmFsaWQga2V5YCk7XG4gICAgfVxuXG4gICAgLy8gaXRlcmF0aW5nIGJhY2t3YXJkcyB0aHJvdWdoIGFuIGFycmF5IGlzIHJlcG9ydGVkbHkgbW9yZSBwZXJmb3JtYW50XG4gICAgY29uc3QgZW50cmllcyA9IE9iamVjdC5lbnRyaWVzKHZhbHVlKTtcbiAgICBmb3IgKGxldCBpID0gZW50cmllcy5sZW5ndGggLSAxOyBpID49IDA7IC0taSkge1xuICAgICAgY29uc3QgW2tleSwgY2hpbGRWYWx1ZV0gPSBlbnRyaWVzW2ldO1xuICAgICAgaWYgKGlzT2JqZWN0KGNoaWxkVmFsdWUpKSB7XG4gICAgICAgIGlmIChzZWVuLmhhcyhjaGlsZFZhbHVlKSkge1xuICAgICAgICAgIHRocm93IG5ldyBFcnJvcignY2lyY3VsYXIgcmVmZXJlbmNlIGRldGVjdGVkJyk7XG4gICAgICAgIH1cblxuICAgICAgICBzZWVuLmFkZChjaGlsZFZhbHVlKTtcbiAgICAgIH1cblxuICAgICAgc3RhY2sucHVzaCh7XG4gICAgICAgIHZhbHVlOiBjaGlsZFZhbHVlLFxuICAgICAgICBwcmV2aW91c0tleToga2V5LFxuICAgICAgfSk7XG4gICAgfVxuICB9XG59XG4iXSwibWFwcGluZ3MiOiI7Ozs7OztBQUFBO0FBQ0E7QUFDQTtBQUNBOztBQU9BO0FBQ0E7QUFDQTtBQUNBLE1BQU1BLGNBQWMsR0FBR0EsQ0FBQ0MsR0FBUSxFQUFFQyxRQUFnQixLQUNoREMsTUFBTSxDQUFDQyxTQUFTLENBQUNKLGNBQWMsQ0FBQ0ssSUFBSSxDQUFDSixHQUFHLEVBQUVDLFFBQVEsQ0FBQztBQUVyRCxNQUFNSSxRQUFRLEdBQUlMLEdBQVEsSUFBSyxPQUFPQSxHQUFHLEtBQUssUUFBUSxJQUFJQSxHQUFHLEtBQUssSUFBSTs7QUFFdEU7QUFDTyxTQUFTTSxjQUFjQSxDQUFDTixHQUFRLEVBQUU7RUFDdkMsSUFBSSxDQUFDSyxRQUFRLENBQUNMLEdBQUcsQ0FBQyxFQUFFO0lBQ2xCO0VBQ0Y7RUFFQSxNQUFNTyxLQUFrQixHQUFHLENBQ3pCO0lBQ0VDLEtBQUssRUFBRVIsR0FBRztJQUNWUyxXQUFXLEVBQUU7RUFDZixDQUFDLENBQ0Y7RUFDRCxNQUFNQyxJQUFJLEdBQUcsSUFBSUMsT0FBTyxDQUFDLENBQUNYLEdBQUcsQ0FBQyxDQUFDO0VBRS9CLE9BQU9PLEtBQUssQ0FBQ0ssTUFBTSxHQUFHLENBQUMsRUFBRTtJQUN2QixNQUFNO01BQUVKLEtBQUs7TUFBRUM7SUFBWSxDQUFDLEdBQUdGLEtBQUssQ0FBQ00sR0FBRyxDQUFDLENBQUU7SUFFM0MsSUFBSSxDQUFDUixRQUFRLENBQUNHLEtBQUssQ0FBQyxFQUFFO01BQ3BCO0lBQ0Y7SUFFQSxJQUFJVCxjQUFjLENBQUNTLEtBQUssRUFBRSxXQUFXLENBQUMsRUFBRTtNQUN0QyxNQUFNLElBQUlNLEtBQUssQ0FBRSwrQkFBOEIsQ0FBQztJQUNsRDtJQUVBLElBQUlmLGNBQWMsQ0FBQ1MsS0FBSyxFQUFFLFdBQVcsQ0FBQyxJQUFJQyxXQUFXLEtBQUssYUFBYSxFQUFFO01BQ3ZFLE1BQU0sSUFBSUssS0FBSyxDQUFFLDJDQUEwQyxDQUFDO0lBQzlEOztJQUVBO0lBQ0EsTUFBTUMsT0FBTyxHQUFHYixNQUFNLENBQUNhLE9BQU8sQ0FBQ1AsS0FBSyxDQUFDO0lBQ3JDLEtBQUssSUFBSVEsQ0FBQyxHQUFHRCxPQUFPLENBQUNILE1BQU0sR0FBRyxDQUFDLEVBQUVJLENBQUMsSUFBSSxDQUFDLEVBQUUsRUFBRUEsQ0FBQyxFQUFFO01BQzVDLE1BQU0sQ0FBQ0MsR0FBRyxFQUFFQyxVQUFVLENBQUMsR0FBR0gsT0FBTyxDQUFDQyxDQUFDLENBQUM7TUFDcEMsSUFBSVgsUUFBUSxDQUFDYSxVQUFVLENBQUMsRUFBRTtRQUN4QixJQUFJUixJQUFJLENBQUNTLEdBQUcsQ0FBQ0QsVUFBVSxDQUFDLEVBQUU7VUFDeEIsTUFBTSxJQUFJSixLQUFLLENBQUMsNkJBQTZCLENBQUM7UUFDaEQ7UUFFQUosSUFBSSxDQUFDVSxHQUFHLENBQUNGLFVBQVUsQ0FBQztNQUN0QjtNQUVBWCxLQUFLLENBQUNjLElBQUksQ0FBQztRQUNUYixLQUFLLEVBQUVVLFVBQVU7UUFDakJULFdBQVcsRUFBRVE7TUFDZixDQUFDLENBQUM7SUFDSjtFQUNGO0FBQ0YifQ==