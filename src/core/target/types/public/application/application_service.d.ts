import { History } from 'history';
import { HttpSetup, HttpStart } from '../http';
import { OverlayStart } from '../overlays';
import { ContextSetup } from '../context';
import { InternalApplicationSetup, InternalApplicationStart } from './types';
interface SetupDeps {
    context: ContextSetup;
    http: HttpSetup;
    history?: History<any>;
    /** Used to redirect to external urls */
    redirectTo?: (path: string) => void;
}
interface StartDeps {
    http: HttpStart;
    overlays: OverlayStart;
}
/**
 * Service that is responsible for registering new applications.
 * @internal
 */
export declare class ApplicationService {
    private readonly apps;
    private readonly mounters;
    private readonly capabilities;
    private readonly appInternalStates;
    private currentAppId$;
    private currentActionMenu$;
    private readonly statusUpdaters$;
    private readonly subscriptions;
    private stop$;
    private registrationClosed;
    private history?;
    private mountContext?;
    private navigate?;
    private redirectTo?;
    setup({ context, http: { basePath }, redirectTo, history, }: SetupDeps): InternalApplicationSetup;
    start({ http, overlays }: StartDeps): Promise<InternalApplicationStart>;
    private setAppLeaveHandler;
    private setAppActionMenu;
    private refreshCurrentActionMenu;
    private shouldNavigate;
    private onBeforeUnload;
    stop(): void;
}
export {};
//# sourceMappingURL=application_service.d.ts.map