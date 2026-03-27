import { ConfigDeprecationWithContext, ConfigDeprecationLogger } from './types';
/**
 * Applies deprecations on given configuration and logs any deprecation warning using provided logger.
 *
 * @internal
 */
export declare const applyDeprecations: (config: Record<string, any>, deprecations: ConfigDeprecationWithContext[], logger?: ConfigDeprecationLogger) => Record<string, any>;
//# sourceMappingURL=apply_deprecations.d.ts.map