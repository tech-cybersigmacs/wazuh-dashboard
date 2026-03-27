import { ParseResult } from './grammar';
import { monaco } from '../monaco';
export declare class WorkerProxyService {
    private worker;
    getAnnos(modelUri: monaco.Uri): Promise<ParseResult | undefined>;
    setup(): void;
    stop(): void;
}
