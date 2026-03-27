import { Type, TypeOptions } from './type';
export declare type IpVersion = 'ipv4' | 'ipv6';
export declare type IpOptions = TypeOptions<string> & {
    /**
     * IP versions to accept, defaults to ['ipv4', 'ipv6'].
     */
    versions: IpVersion[];
};
export declare class IpType extends Type<string> {
    constructor(options?: IpOptions);
    protected handleError(type: string, { value, version }: Record<string, any>): string | undefined;
}
//# sourceMappingURL=ip_type.d.ts.map