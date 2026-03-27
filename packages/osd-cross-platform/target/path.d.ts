export declare const NAMESPACE_PREFIX: string;
/**
 * Get a standardized reference to a path
 * @param {string} path - the path to standardize
 * @param {boolean} [usePosix=true] - produce a posix reference
 * @param {boolean} [escapedBackslashes=true] - on Windows, double-backslash the reference
 * @param {boolean} [returnUNC=false] - produce an extended reference
 */
export declare const standardize: (path: string, usePosix?: boolean, escapedBackslashes?: boolean, returnUNC?: boolean) => string;
/**
 * Checks if Windows 8.3 short names are supported on the volume of the given path
 * @param {string} [path='.'] - the path to examine
 */
export declare const shortNamesSupportedSync: (path?: string) => boolean;
/**
 * @borrows shortNamesSupportedSync
 */
export declare const shortNameSupportedSync: (path?: string) => boolean;
/**
 * Get the full pathname
 * @param {string} path - the path to resolve
 */
export declare const resolveToFullPathSync: (path: string) => string;
/**
 * @borrows resolveToFullPathSync
 */
export declare const resolveToFullNameSync: (path: string) => string;
/**
 * Get the short pathname
 * @param {string} path - the path to resolve
 */
export declare const resolveToShortPathSync: (path: string) => string;
/**
 * @borrows resolveToShortPathSync
 */
export declare const resolveToShortNameSync: (path: string) => string;
/**
 * Get the canonical pathname
 * @param {string} path - the path to resolve
 */
export declare const realPathSync: (path: string) => string;
/**
 * @borrows realPathSync
 */
export declare const realpathSync: (path: string) => string;
/**
 * Get the canonical pathname
 * @param {string} path - the path to resolve
 */
export declare const realShortPathSync: (path: string) => string;
/**
 * @borrows realShortPathSync
 */
export declare const realshortpathSync: (path: string) => string;
//# sourceMappingURL=path.d.ts.map