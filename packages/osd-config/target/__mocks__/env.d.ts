import { EnvOptions } from '../env';
declare type DeepPartial<T> = {
    [P in keyof T]?: T[P] extends Array<infer R> ? Array<DeepPartial<R>> : DeepPartial<T[P]>;
};
export declare function getEnvOptions(options?: DeepPartial<EnvOptions>): EnvOptions;
export {};
//# sourceMappingURL=env.d.ts.map