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
exports.transformFileWithBabel = void 0;
const tslib_1 = require("tslib");
const Babel = tslib_1.__importStar(require("@babel/core"));
const transformedFiles = new WeakSet();
/**
 * Returns a promise that resolves when the file has been
 * mutated so the contents of the file are tranformed with
 * babel, include inline sourcemaps, and the filename has
 * been updated to use .js.
 *
 * If the file was previously transformed with this function
 * the promise will just resolve immediately.
 */
async function transformFileWithBabel(file) {
    if (!(file.contents instanceof Buffer)) {
        throw new Error('file must be buffered');
    }
    if (transformedFiles.has(file)) {
        return;
    }
    const source = file.contents.toString('utf8');
    const result = await Babel.transformAsync(source, {
        babelrc: false,
        configFile: false,
        sourceMaps: 'inline',
        filename: file.path,
        presets: [require.resolve('@osd/babel-preset/node_preset')],
    });
    if (!result || typeof result.code !== 'string') {
        throw new Error('babel transformation failed without an error...');
    }
    file.contents = Buffer.from(result.code);
    file.extname = '.js';
    transformedFiles.add(file);
}
exports.transformFileWithBabel = transformFileWithBabel;
