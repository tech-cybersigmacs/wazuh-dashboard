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
exports.createDefaultSpace = exports.cleanOpenSearchDashboardsIndices = exports.migrateOpenSearchDashboardsIndex = exports.deleteOpenSearchDashboardsIndices = void 0;
const delete_index_1 = require("./delete_index");
/**
 * Deletes all indices that start with `.kibana`
 */
async function deleteOpenSearchDashboardsIndices({ client, stats, log, }) {
    const indexNames = await fetchOpenSearchDashboardsIndices(client);
    if (!indexNames.length) {
        return;
    }
    await client.indices.putSettings({
        index: indexNames,
        body: { blocks: { read_only: false } },
    });
    for (const indexName of indexNames) {
        await delete_index_1.deleteIndex({
            client,
            stats,
            index: indexName,
            log,
        });
    }
    return indexNames;
}
exports.deleteOpenSearchDashboardsIndices = deleteOpenSearchDashboardsIndices;
/**
 * Given an opensearch client, and a logger, migrates the `.kibana` index. This
 * builds up an object that implements just enough of the osdMigrations interface
 * as is required by migrations.
 */
async function migrateOpenSearchDashboardsIndex({ client, osdClient, }) {
    // we allow dynamic mappings on the index, as some interceptors are accessing documents before
    // the migration is actually performed. The migrator will put the value back to `strict` after migration.
    await client.indices.putMapping({
        index: '.kibana',
        body: {
            dynamic: true,
        },
    });
    await osdClient.savedObjects.migrate();
}
exports.migrateOpenSearchDashboardsIndex = migrateOpenSearchDashboardsIndex;
/**
 * Migrations mean that the OpenSearch Dashboards index will look something like:
 * .kibana, .kibana_1, .kibana_323, etc. This finds all indices starting
 * with .kibana then filters out any that aren't actually OpenSearch Dashboards's core
 * index (e.g. we don't want to remove .opensearch_dashboards_task_manager or the like).
 */
async function fetchOpenSearchDashboardsIndices(client) {
    const opensearchDashboardsIndices = await client.cat.indices({
        index: '.kibana*',
        format: 'json',
    });
    const isOpenSearchDashboardsIndex = (index) => /^\.kibana(:?_\d*)?$/.test(index);
    return opensearchDashboardsIndices.body
        .map((x) => { var _a, _b; return (_b = (_a = x.index) === null || _a === void 0 ? void 0 : _a.toString()) !== null && _b !== void 0 ? _b : ''; })
        .filter(isOpenSearchDashboardsIndex);
}
async function cleanOpenSearchDashboardsIndices({ client, stats, log, opensearchDashboardsPluginIds, }) {
    if (!opensearchDashboardsPluginIds.includes('spaces')) {
        return await deleteOpenSearchDashboardsIndices({
            client,
            stats,
            log,
        });
    }
    while (true) {
        const resp = await client.deleteByQuery({
            index: `.kibana`,
            body: {
                query: {
                    bool: {
                        must_not: {
                            ids: {
                                values: ['space:default'],
                            },
                        },
                    },
                },
            },
        });
        if (resp.body.total !== resp.body.deleted) {
            log.warning('delete by query deleted %d of %d total documents, trying again', resp.body.deleted, resp.body.total);
            continue;
        }
        break;
    }
    log.warning(`since spaces are enabled, all objects other than the default space were deleted from ` +
        `.kibana rather than deleting the whole index`);
    stats.deletedIndex('.kibana');
}
exports.cleanOpenSearchDashboardsIndices = cleanOpenSearchDashboardsIndices;
async function createDefaultSpace({ index, client }) {
    await client.create({
        index,
        id: 'space:default',
        body: {
            type: 'space',
            updated_at: new Date().toISOString(),
            space: {
                name: 'Default Space',
                description: 'This is the default space',
                disabledFeatures: [],
                _reserved: true,
            },
        },
    });
}
exports.createDefaultSpace = createDefaultSpace;
//# sourceMappingURL=opensearch_dashboards_index.js.map