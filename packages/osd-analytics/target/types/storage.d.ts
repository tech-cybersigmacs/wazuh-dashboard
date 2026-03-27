import { Report } from './report';
export interface Storage<T = any, S = void> {
    get: (key: string) => T | null;
    set: (key: string, value: T) => S;
    remove: (key: string) => T | null;
    clear: () => void;
}
export declare class ReportStorageManager {
    storageKey: string;
    private storage?;
    constructor(storageKey: string, storage?: Storage);
    get(): Report | undefined;
    store(report: Report): void;
}
//# sourceMappingURL=storage.d.ts.map