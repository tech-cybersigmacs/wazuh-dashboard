/// <reference types="jest" />
import { CoreContext } from './core_context';
import { Env, IConfigService } from './config';
import { ILoggingSystem } from './logging';
declare function create({ env, logger, configService, }?: {
    env?: Env;
    logger?: jest.Mocked<ILoggingSystem>;
    configService?: jest.Mocked<IConfigService>;
}): DeeplyMockedKeys<CoreContext>;
export declare const mockCoreContext: {
    create: typeof create;
};
export {};
//# sourceMappingURL=core_context.mock.d.ts.map