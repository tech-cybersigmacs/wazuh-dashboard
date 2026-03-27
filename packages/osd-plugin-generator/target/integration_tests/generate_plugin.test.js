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
const del_1 = tslib_1.__importDefault(require("del"));
const execa_1 = tslib_1.__importDefault(require("execa"));
const cross_platform_1 = require("@osd/cross-platform");
const dev_utils_1 = require("@osd/dev-utils");
const globby_1 = tslib_1.__importDefault(require("globby"));
// Has to be a posix reference because it is used to generate glob patterns
const GENERATED_DIR = cross_platform_1.standardize(path_1.default.resolve(cross_platform_1.REPO_ROOT, `plugins`), true);
expect.addSnapshotSerializer(dev_utils_1.createAbsolutePathSerializer((process === null || process === void 0 ? void 0 : process.platform) === 'win32' ? cross_platform_1.standardize(cross_platform_1.REPO_ROOT, true) : cross_platform_1.REPO_ROOT));
beforeEach(async () => {
    await del_1.default([`${GENERATED_DIR}/**`, `!${GENERATED_DIR}`, `!${GENERATED_DIR}/.gitignore`], {
        force: true,
    });
});
afterEach(async () => {
    await del_1.default([`${GENERATED_DIR}/**`, `!${GENERATED_DIR}`, `!${GENERATED_DIR}/.gitignore`], {
        force: true,
    });
});
it('generates a plugin', async () => {
    await execa_1.default(process.execPath, ['scripts/generate_plugin.js', '-y', '--name=foo'], {
        cwd: cross_platform_1.REPO_ROOT,
        buffer: true,
    });
    const paths = await globby_1.default('**/*', {
        cwd: GENERATED_DIR,
        absolute: true,
        dot: true,
        onlyFiles: true,
        ignore: ['**/.git'],
    });
    expect(paths.sort((a, b) => a.localeCompare(b))).toMatchInlineSnapshot(`
    Array [
      <absolute path>/plugins/.gitignore,
      <absolute path>/plugins/foo/.eslintrc.js,
      <absolute path>/plugins/foo/.gitignore,
      <absolute path>/plugins/foo/.i18nrc.json,
      <absolute path>/plugins/foo/common/index.ts,
      <absolute path>/plugins/foo/opensearch_dashboards.json,
      <absolute path>/plugins/foo/package.json,
      <absolute path>/plugins/foo/public/application.tsx,
      <absolute path>/plugins/foo/public/components/app.tsx,
      <absolute path>/plugins/foo/public/index.scss,
      <absolute path>/plugins/foo/public/index.ts,
      <absolute path>/plugins/foo/public/plugin.ts,
      <absolute path>/plugins/foo/public/types.ts,
      <absolute path>/plugins/foo/README.md,
      <absolute path>/plugins/foo/server/index.ts,
      <absolute path>/plugins/foo/server/plugin.ts,
      <absolute path>/plugins/foo/server/routes/index.ts,
      <absolute path>/plugins/foo/server/types.ts,
      <absolute path>/plugins/foo/translations/ja-JP.json,
      <absolute path>/plugins/foo/tsconfig.json,
    ]
  `);
});
it('generates a plugin without UI', async () => {
    await execa_1.default(process.execPath, ['scripts/generate_plugin.js', '--name=bar', '-y', '--no-ui'], {
        cwd: cross_platform_1.REPO_ROOT,
        buffer: true,
    });
    const paths = await globby_1.default('**/*', {
        cwd: GENERATED_DIR,
        absolute: true,
        dot: true,
        onlyFiles: true,
        ignore: ['**/.git'],
    });
    expect(paths.sort((a, b) => a.localeCompare(b))).toMatchInlineSnapshot(`
    Array [
      <absolute path>/plugins/.gitignore,
      <absolute path>/plugins/bar/.eslintrc.js,
      <absolute path>/plugins/bar/.gitignore,
      <absolute path>/plugins/bar/.i18nrc.json,
      <absolute path>/plugins/bar/common/index.ts,
      <absolute path>/plugins/bar/opensearch_dashboards.json,
      <absolute path>/plugins/bar/package.json,
      <absolute path>/plugins/bar/README.md,
      <absolute path>/plugins/bar/server/index.ts,
      <absolute path>/plugins/bar/server/plugin.ts,
      <absolute path>/plugins/bar/server/routes/index.ts,
      <absolute path>/plugins/bar/server/types.ts,
      <absolute path>/plugins/bar/tsconfig.json,
    ]
  `);
});
it('generates a plugin without server plugin', async () => {
    await execa_1.default(process.execPath, ['scripts/generate_plugin.js', '--name=baz', '-y', '--no-server'], {
        cwd: cross_platform_1.REPO_ROOT,
        buffer: true,
    });
    const paths = await globby_1.default('**/*', {
        cwd: GENERATED_DIR,
        absolute: true,
        dot: true,
        onlyFiles: true,
        ignore: ['**/.git'],
    });
    expect(paths.sort((a, b) => a.localeCompare(b))).toMatchInlineSnapshot(`
    Array [
      <absolute path>/plugins/.gitignore,
      <absolute path>/plugins/baz/.eslintrc.js,
      <absolute path>/plugins/baz/.gitignore,
      <absolute path>/plugins/baz/.i18nrc.json,
      <absolute path>/plugins/baz/common/index.ts,
      <absolute path>/plugins/baz/opensearch_dashboards.json,
      <absolute path>/plugins/baz/package.json,
      <absolute path>/plugins/baz/public/application.tsx,
      <absolute path>/plugins/baz/public/components/app.tsx,
      <absolute path>/plugins/baz/public/index.scss,
      <absolute path>/plugins/baz/public/index.ts,
      <absolute path>/plugins/baz/public/plugin.ts,
      <absolute path>/plugins/baz/public/types.ts,
      <absolute path>/plugins/baz/README.md,
      <absolute path>/plugins/baz/translations/ja-JP.json,
      <absolute path>/plugins/baz/tsconfig.json,
    ]
  `);
});
//# sourceMappingURL=generate_plugin.test.js.map