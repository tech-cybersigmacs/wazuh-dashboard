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
exports.emptyOpenSearchDashboardsIndexAction = void 0;
const lib_1 = require("../lib");
async function emptyOpenSearchDashboardsIndexAction({ client, log, osdClient, }) {
    const stats = lib_1.createStats('emptyOpenSearchDashboardsIndex', log);
    await lib_1.deleteOpenSearchDashboardsIndices({ client, stats, log });
    await lib_1.migrateOpenSearchDashboardsIndex({ client, osdClient });
    return stats;
}
exports.emptyOpenSearchDashboardsIndexAction = emptyOpenSearchDashboardsIndexAction;
//# sourceMappingURL=empty_opensearch_dashboards_index.js.map