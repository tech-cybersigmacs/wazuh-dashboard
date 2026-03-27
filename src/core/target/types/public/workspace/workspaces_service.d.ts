import { BehaviorSubject } from 'rxjs';
import { CoreService, WorkspaceAttribute } from '../../types';
declare type WorkspaceObject = WorkspaceAttribute & {
    readonly?: boolean;
};
interface WorkspaceObservables {
    /**
     * Indicates the current activated workspace id, the value should be changed every time
     * when switching to a different workspace
     */
    currentWorkspaceId$: BehaviorSubject<string>;
    /**
     * The workspace that is derived from `currentWorkspaceId` and `workspaceList`, if
     * `currentWorkspaceId` cannot be found from `workspaceList`, it will return an error
     *
     * This value MUST NOT set manually from outside of WorkspacesService
     */
    currentWorkspace$: BehaviorSubject<WorkspaceObject | null>;
    /**
     * The list of available workspaces. This workspace list should be set by whoever
     * implemented the workspace functionalities, core workspace module should not be
     * aware of how to populate the workspace list.
     */
    workspaceList$: BehaviorSubject<WorkspaceObject[]>;
    /**
     * This is a flag which indicates the WorkspacesService module is initialized and ready
     * for consuming by others. For example, the `workspaceList` has been set, etc
     */
    initialized$: BehaviorSubject<boolean>;
}
export declare type WorkspacesSetup = WorkspaceObservables;
export declare type WorkspacesStart = WorkspaceObservables;
export declare class WorkspacesService implements CoreService<WorkspacesSetup, WorkspacesStart> {
    private currentWorkspaceId$;
    private workspaceList$;
    private currentWorkspace$;
    private initialized$;
    constructor();
    setup(): WorkspacesSetup;
    start(): WorkspacesStart;
    stop(): Promise<void>;
}
export {};
//# sourceMappingURL=workspaces_service.d.ts.map