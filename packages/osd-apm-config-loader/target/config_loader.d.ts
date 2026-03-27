import { ApmConfiguration } from './config';
/**
 * Load the APM configuration.
 *
 * @param argv the `process.argv` arguments
 * @param rootDir The root directory of opensearch-dashboards (where the sources and the `package.json` file are)
 * @param production true for production builds, false otherwise
 */
export declare const loadConfiguration: (argv: string[], rootDir: string, isDistributable: boolean) => ApmConfiguration;
//# sourceMappingURL=config_loader.d.ts.map