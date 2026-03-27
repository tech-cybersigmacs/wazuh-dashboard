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
exports.renderTemplates = void 0;
const tslib_1 = require("tslib");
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
const path_1 = tslib_1.__importDefault(require("path"));
const stream_1 = require("stream");
const util_1 = require("util");
const vinyl_fs_1 = tslib_1.__importDefault(require("vinyl-fs"));
const prettier_1 = tslib_1.__importDefault(require("prettier"));
const utils_1 = require("@osd/utils");
const dev_utils_1 = require("@osd/dev-utils");
const ejs_1 = tslib_1.__importDefault(require("ejs"));
const minimatch_1 = require("minimatch");
const casing_1 = require("./casing");
const asyncPipeline = util_1.promisify(stream_1.pipeline);
const excludeFiles = (globs) => {
    const patterns = globs.map((g) => new minimatch_1.Minimatch(g, {
        matchBase: true,
    }));
    return dev_utils_1.transformFileStream((file) => {
        const path = file.relative.replace(/\.ejs$/, '');
        const exclude = patterns.some((p) => p.match(path));
        if (exclude) {
            return null;
        }
    });
};
/**
 * Stream all the files from the template directory, ignoring
 * certain files based on the answers, process the .ejs templates
 * to the output files they represent, renaming the .ejs files to
 * remove that extension, then run every file through prettier
 * before writing the files to the output directory.
 */
async function renderTemplates({ outputDir, answers, }) {
    const prettierConfig = await prettier_1.default.resolveConfig(process.cwd());
    const defaultTemplateData = {
        name: answers.name,
        internalPlugin: !!answers.internal,
        thirdPartyPlugin: !answers.internal,
        hasServer: !!answers.server,
        hasUi: !!answers.ui,
        camelCase: casing_1.camelCase,
        snakeCase: casing_1.snakeCase,
        upperCamelCase: casing_1.upperCamelCase,
    };
    await asyncPipeline(vinyl_fs_1.default.src(['**/*'], {
        dot: true,
        buffer: true,
        nodir: true,
        cwd: path_1.default.resolve(__dirname, '../template'),
    }), 
    // exclude files from the template based on selected options, patterns
    // are matched without the .ejs extension
    excludeFiles([].concat(answers.ui ? [] : 'public/**/*', answers.ui && !answers.internal ? [] : ['translations/**/*', 'i18nrc.json'], answers.server ? [] : 'server/**/*', !answers.internal ? [] : ['eslintrc.js', 'tsconfig.json', 'package.json', '.gitignore'])), 
    // render .ejs templates and rename to not use .ejs extension
    dev_utils_1.transformFileStream((file) => {
        if (file.extname !== '.ejs') {
            return;
        }
        const templateData = {
            ...defaultTemplateData,
            importFromRoot(rootRelative) {
                const filesOutputDirname = path_1.default.dirname(path_1.default.resolve(outputDir, file.relative));
                const target = path_1.default.resolve(utils_1.REPO_ROOT, rootRelative);
                return path_1.default.relative(filesOutputDirname, target);
            },
        };
        // render source and write back to file object
        file.contents = Buffer.from(ejs_1.default.render(file.contents.toString('utf8'), templateData, {
            beautify: false,
        }));
        // file.stem is the basename but without the extension
        file.basename = file.stem;
    }), 
    // format each file with prettier
    dev_utils_1.transformFileStream((file) => {
        if (!file.extname) {
            return;
        }
        file.contents = Buffer.from(prettier_1.default.format(file.contents.toString('utf8'), {
            ...prettierConfig,
            filepath: file.path,
        }));
    }), 
    // write files to disk
    vinyl_fs_1.default.dest(outputDir));
}
exports.renderTemplates = renderTemplates;
//# sourceMappingURL=render_template.js.map