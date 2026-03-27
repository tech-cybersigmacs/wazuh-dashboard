/// <reference types="jest" />
import { ChromeService, InternalChromeStart } from './';
export declare const chromeServiceMock: {
    create: () => jest.Mocked<Pick<ChromeService, "start" | "stop">>;
    createStartContract: () => DeeplyMockedKeys<InternalChromeStart>;
};
//# sourceMappingURL=chrome_service.mock.d.ts.map