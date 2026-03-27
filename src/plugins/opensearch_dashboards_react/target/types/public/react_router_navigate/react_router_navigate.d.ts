import { ScopedHistory } from 'opensearch-dashboards/public';
import { History } from 'history';
interface LocationObject {
    pathname?: string;
    search?: string;
    hash?: string;
}
export declare const toLocationObject: (to: string | LocationObject) => LocationObject;
export declare const reactRouterNavigate: (history: ScopedHistory | History, to: string | LocationObject, onClickCallback?: Function | undefined) => {
    href: string;
    onClick: (event: any) => void;
};
export declare const reactRouterOnClickHandler: (history: ScopedHistory | History, to: string | LocationObject, onClickCallback?: Function | undefined) => (event: any) => void;
export {};
//# sourceMappingURL=react_router_navigate.d.ts.map