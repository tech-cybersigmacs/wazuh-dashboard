/// <reference types="jest" />
import { RawConfigService } from './raw_config_service';
import { Observable } from 'rxjs';
export declare const rawConfigServiceMock: {
    create: ({ rawConfig, rawConfig$, }?: {
        rawConfig?: Record<string, any> | undefined;
        rawConfig$?: Observable<Record<string, any>> | undefined;
    }) => jest.Mocked<Pick<RawConfigService, import("@osd/utility-types").MethodKeysOf<RawConfigService>>>;
};
//# sourceMappingURL=raw_config_service.mock.d.ts.map