export declare type MessageTypes = 'verbose' | 'debug' | 'info' | 'success' | 'warning' | 'error' | 'write';
export interface Message {
    type: MessageTypes;
    indent: number;
    args: any[];
}
//# sourceMappingURL=message.d.ts.map