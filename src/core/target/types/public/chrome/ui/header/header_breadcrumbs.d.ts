import React from 'react';
import { Observable } from 'rxjs';
import { ChromeBreadcrumb } from '../../chrome_service';
interface Props {
    appTitle$: Observable<string>;
    breadcrumbs$: Observable<ChromeBreadcrumb[]>;
}
export declare function HeaderBreadcrumbs({ appTitle$, breadcrumbs$ }: Props): React.JSX.Element;
export {};
//# sourceMappingURL=header_breadcrumbs.d.ts.map