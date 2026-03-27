import './collapsible_nav.scss';
import React from 'react';
import * as Rx from 'rxjs';
import { ChromeNavLink, ChromeRecentlyAccessedHistoryItem } from '../..';
import { InternalApplicationStart } from '../../../application/types';
import { HttpStart } from '../../../http';
import { OnIsLockedUpdate } from './';
import type { Logos } from '../../../../common/types';
interface Props {
    appId$: InternalApplicationStart['currentAppId$'];
    basePath: HttpStart['basePath'];
    id: string;
    isLocked: boolean;
    isNavOpen: boolean;
    homeHref: string;
    navLinks$: Rx.Observable<ChromeNavLink[]>;
    recentlyAccessed$: Rx.Observable<ChromeRecentlyAccessedHistoryItem[]>;
    storage?: Storage;
    onIsLockedUpdate: OnIsLockedUpdate;
    closeNav: () => void;
    navigateToApp: InternalApplicationStart['navigateToApp'];
    navigateToUrl: InternalApplicationStart['navigateToUrl'];
    customNavLink$: Rx.Observable<ChromeNavLink | undefined>;
    logos: Logos;
}
export declare function CollapsibleNav({ basePath, id, isLocked, isNavOpen, homeHref, storage, onIsLockedUpdate, closeNav, navigateToApp, navigateToUrl, logos, ...observables }: Props): React.JSX.Element;
export {};
//# sourceMappingURL=collapsible_nav.d.ts.map