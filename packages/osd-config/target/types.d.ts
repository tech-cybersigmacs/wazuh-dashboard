/**
 * @public
 */
export interface PackageInfo {
    version: string;
    branch: string;
    buildNum: number;
    buildSha: string;
    dist: boolean;
}
/**
 * @public
 */
export interface EnvironmentMode {
    name: 'development' | 'production';
    dev: boolean;
    prod: boolean;
}
//# sourceMappingURL=types.d.ts.map