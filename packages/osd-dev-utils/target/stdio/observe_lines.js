"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.observeLines = void 0;
const tslib_1 = require("tslib");
const Rx = tslib_1.__importStar(require("rxjs"));
const operators_1 = require("rxjs/operators");
const SEP = /\r?\n/;
const observe_readable_1 = require("./observe_readable");
/**
 *  Creates an Observable from a Readable Stream that:
 *   - splits data from `readable` into lines
 *   - completes when `readable` emits "end"
 *   - fails if `readable` emits "errors"
 *
 *  @param  {ReadableStream} readable
 *  @return {Rx.Observable}
 */
function observeLines(readable) {
    const done$ = observe_readable_1.observeReadable(readable).pipe(operators_1.share());
    const scan$ = Rx.fromEvent(readable, 'data').pipe(operators_1.scan(({ buffer }, chunk) => {
        buffer += chunk;
        const lines = [];
        while (true) {
            const match = buffer.match(SEP);
            if (!match || match.index === undefined) {
                break;
            }
            lines.push(buffer.slice(0, match.index));
            buffer = buffer.slice(match.index + match[0].length);
        }
        return { buffer, lines };
    }, { buffer: '' }), 
    // stop if done completes or errors
    operators_1.takeUntil(done$.pipe(operators_1.materialize())), operators_1.share());
    return Rx.merge(
    // use done$ to provide completion/errors
    done$, 
    // merge in the "lines" from each step
    scan$.pipe(operators_1.mergeMap(({ lines }) => lines || [])), 
    // inject the "unsplit" data at the end
    scan$.pipe(operators_1.last(), operators_1.mergeMap(({ buffer }) => (buffer ? [buffer] : [])), 
    // if there were no lines, last() will error, so catch and complete
    operators_1.catchError(() => Rx.empty())));
}
exports.observeLines = observeLines;
