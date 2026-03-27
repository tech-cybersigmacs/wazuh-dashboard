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
exports.OsdClient = void 0;
const osd_client_requester_1 = require("./osd_client_requester");
const osd_client_status_1 = require("./osd_client_status");
const osd_client_plugins_1 = require("./osd_client_plugins");
const osd_client_version_1 = require("./osd_client_version");
const osd_client_saved_objects_1 = require("./osd_client_saved_objects");
const osd_client_ui_settings_1 = require("./osd_client_ui_settings");
class OsdClient {
    /**
     * Basic OpenSearch Dashboards server client that implements common behaviors for talking
     * to the OpenSearch Dashboards server from dev tooling.
     */
    constructor(options) {
        if (!options.url) {
            throw new Error('missing OpenSearch Dashboards url');
        }
        if (!options.log) {
            throw new Error('missing ToolingLog');
        }
        this.log = options.log;
        this.uiSettingDefaults = options.uiSettingDefaults;
        this.requester = new osd_client_requester_1.OsdClientRequester(this.log, {
            url: options.url,
            certificateAuthorities: options.certificateAuthorities,
        });
        this.status = new osd_client_status_1.OsdClientStatus(this.requester);
        this.plugins = new osd_client_plugins_1.OsdClientPlugins(this.status);
        this.version = new osd_client_version_1.OsdClientVersion(this.status);
        this.savedObjects = new osd_client_saved_objects_1.OsdClientSavedObjects(this.log, this.requester);
        this.uiSettings = new osd_client_ui_settings_1.OsdClientUiSettings(this.log, this.requester, this.uiSettingDefaults);
    }
    /**
     * Make a direct request to the OpenSearch Dashboards server
     */
    async request(options) {
        return await this.requester.request(options);
    }
    resolveUrl(relativeUrl) {
        return this.requester.resolveUrl(relativeUrl);
    }
}
exports.OsdClient = OsdClient;
