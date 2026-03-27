import { InternalCoreStart } from './internal_types';
import { OpenSearchDashboardsRequest } from './http/router';
import { InternalSavedObjectsServiceStart } from './saved_objects';
import { InternalOpenSearchServiceStart, IScopedClusterClient, LegacyScopedClusterClient } from './opensearch';
import { Auditor } from './audit_trail';
import { InternalUiSettingsServiceStart, IUiSettingsClient } from './ui_settings';
declare class CoreOpenSearchRouteHandlerContext {
    #private;
    private readonly opensearchStart;
    private readonly request;
    constructor(opensearchStart: InternalOpenSearchServiceStart, request: OpenSearchDashboardsRequest);
    get client(): IScopedClusterClient;
    get legacy(): {
        client: Pick<LegacyScopedClusterClient, "callAsInternalUser" | "callAsCurrentUser">;
    };
}
declare class CoreSavedObjectsRouteHandlerContext {
    #private;
    private readonly savedObjectsStart;
    private readonly request;
    constructor(savedObjectsStart: InternalSavedObjectsServiceStart, request: OpenSearchDashboardsRequest);
    get client(): Pick<import("./saved_objects").SavedObjectsClient, "find" | "update" | "get" | "delete" | "create" | "errors" | "bulkCreate" | "checkConflicts" | "bulkGet" | "addToNamespaces" | "deleteFromNamespaces" | "bulkUpdate">;
    get typeRegistry(): Pick<import("./saved_objects").SavedObjectTypeRegistry, "getType" | "getVisibleTypes" | "getAllTypes" | "getImportableAndExportableTypes" | "isNamespaceAgnostic" | "isSingleNamespace" | "isMultiNamespace" | "isHidden" | "getIndex" | "isImportableAndExportable">;
}
declare class CoreUiSettingsRouteHandlerContext {
    #private;
    private readonly uiSettingsStart;
    private readonly savedObjectsRouterHandlerContext;
    constructor(uiSettingsStart: InternalUiSettingsServiceStart, savedObjectsRouterHandlerContext: CoreSavedObjectsRouteHandlerContext);
    get client(): IUiSettingsClient;
}
export declare class CoreRouteHandlerContext {
    #private;
    private readonly coreStart;
    private readonly request;
    readonly opensearch: CoreOpenSearchRouteHandlerContext;
    readonly savedObjects: CoreSavedObjectsRouteHandlerContext;
    readonly uiSettings: CoreUiSettingsRouteHandlerContext;
    constructor(coreStart: InternalCoreStart, request: OpenSearchDashboardsRequest);
    get auditor(): Auditor;
}
export {};
//# sourceMappingURL=core_route_handler_context.d.ts.map