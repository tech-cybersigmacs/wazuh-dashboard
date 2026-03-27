export interface ComplianceRule {
    isComplaint: boolean;
    actual: string;
    expected: string | undefined;
    message: string;
}
declare const _default: {
    isTracked: (rules: Record<string, Record<string, {
        approved?: string | undefined;
        rejected?: string[] | undefined;
    }[]>>, nodeInfo: {
        selector: string;
        prop: string;
    }) => boolean;
    getComplianceRule: (rules: Record<string, Record<string, {
        approved?: string | undefined;
        rejected?: string[] | undefined;
    }[]>>, nodeInfo: {
        selector: string;
        prop: string;
        value: string;
    }) => ComplianceRule | undefined;
};
export default _default;
//# sourceMappingURL=compliance_engine.d.ts.map