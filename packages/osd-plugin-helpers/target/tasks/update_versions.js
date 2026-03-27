"use strict";
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateVersions = void 0;
const tslib_1 = require("tslib");
// @ts-ignore
const promises_1 = require("fs/promises");
const path_1 = tslib_1.__importDefault(require("path"));
const dev_utils_1 = require("@osd/dev-utils");
async function updateVersions({ log, sourceDir, pluginVersion, compatibilityVersion, }) {
    // If any of the versions are falsy, we will skip updating them in updateObject
    if (pluginVersion && !/^\d+(\.\d+){2,}/.test(pluginVersion))
        throw dev_utils_1.createFailError('The plugin version should start with #.#.# where # are numbers');
    if (compatibilityVersion && !/^\d+(\.\d+){2,}/.test(compatibilityVersion))
        throw dev_utils_1.createFailError(`The plugin's compatibility version should start with #.#.# where # are numbers`);
    const updateManifestFile = updateFile({
        log,
        file: path_1.default.join(sourceDir, 'opensearch_dashboards.json'),
        updates: {
            version: pluginVersion,
            opensearchDashboardsVersion: compatibilityVersion,
        },
    });
    const updatePackageJson = updateFile({
        log,
        file: path_1.default.join(sourceDir, 'package.json'),
        updates: {
            version: pluginVersion,
            opensearchDashboards: {
                version: compatibilityVersion,
                templateVersion: compatibilityVersion,
            },
        },
    });
    await Promise.all([updateManifestFile, updatePackageJson]);
    return true;
}
exports.updateVersions = updateVersions;
async function updateFile({ log, file, updates }) {
    log.info('Updating', file);
    let json;
    try {
        json = JSON.parse(await promises_1.readFile(file, 'utf8'));
    }
    catch (ex) {
        log.error(ex);
        throw dev_utils_1.createFailError(`Failed to parse ${file}`);
    }
    const context = {
        original: json,
        updates,
    };
    updateObject(context);
    try {
        await promises_1.writeFile(file, JSON.stringify(json, null, 2), 'utf8');
    }
    catch (ex) {
        log.error(ex);
        throw dev_utils_1.createFailError(`Failed to update ${file}`);
    }
    log.success(`Updated`, file);
}
// Copies values in `updates` onto `obj` only if the keys exist
function updateObject({ original, updates }) {
    for (const key in updates) {
        if (!updates[key])
            continue;
        // If `key` is not found in `original`, just skip it
        if (key in original) {
            // If both are objects, merge them
            if (updates[key] === 'object' && typeof original[key] === 'object') {
                updateObject({
                    original: original[key],
                    updates: updates[key],
                });
                // If the updated value is falsy, skip it
            }
            else if (updates[key]) {
                original[key] = updates[key];
            }
        }
    }
}
//# sourceMappingURL=update_versions.js.map