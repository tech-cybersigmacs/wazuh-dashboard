/// <reference types="jest" />
/// <reference types="@testing-library/jest-dom" />
import { BehaviorSubject } from 'rxjs';
import type { PublicMethodsOf } from '@osd/utility-types';
import { WorkspacesService } from './workspaces_service';
import { WorkspaceAttribute } from '..';
export declare type WorkspacesServiceContract = PublicMethodsOf<WorkspacesService>;
export declare const workspacesServiceMock: {
    create: () => jest.Mocked<WorkspacesServiceContract>;
    createSetupContract: () => {
        currentWorkspaceId$: BehaviorSubject<string>;
        workspaceList$: BehaviorSubject<WorkspaceAttribute[]>;
        currentWorkspace$: BehaviorSubject<WorkspaceAttribute | null>;
        initialized$: BehaviorSubject<boolean>;
    };
    createStartContract: () => {
        currentWorkspaceId$: BehaviorSubject<string>;
        workspaceList$: BehaviorSubject<WorkspaceAttribute[]>;
        currentWorkspace$: BehaviorSubject<WorkspaceAttribute | null>;
        initialized$: BehaviorSubject<boolean>;
    };
};
//# sourceMappingURL=workspaces_service.mock.d.ts.map