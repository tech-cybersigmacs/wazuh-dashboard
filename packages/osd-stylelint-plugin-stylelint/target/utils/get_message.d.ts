/**
 * Generates a message for untracked node information.
 * @param nodeInfo - Information about the node (selector, prop, value).
 * @returns The untracked message.
 */
export declare const getUntrackedMessage: (nodeInfo: {
    selector: string;
    prop: string;
    value: string;
}) => string;
/**
 * Generates a message for tracked node information missing approval.
 * @param nodeInfo - Information about the node (selector, prop, value).
 * @returns The tracked but missing approval message.
 */
export declare const getTrackedMessage: (nodeInfo: {
    selector: string;
    prop: string;
    value: string;
}) => string;
/**
 * Generates a not compliant message with an optional explanation.
 * @param message - The base not compliant message.
 * @param explanation - Optional explanation for the not compliant message.
 * @returns The not compliant message with or without an explanation.
 */
export declare const getNotCompliantMessage: (message: string, explanation?: string | undefined) => string;
//# sourceMappingURL=get_message.d.ts.map