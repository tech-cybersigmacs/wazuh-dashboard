/// <reference types="node" />
import { Type, TypeOptions } from './type';
export declare class BufferType extends Type<Buffer> {
    constructor(options?: TypeOptions<Buffer>);
    protected handleError(type: string, { value }: Record<string, any>): string | undefined;
}
//# sourceMappingURL=buffer_type.d.ts.map