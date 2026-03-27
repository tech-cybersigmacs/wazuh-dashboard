/// <reference types="node" />
import { Stream } from 'stream';
import { Type, TypeOptions } from './type';
export declare class StreamType extends Type<Stream> {
    constructor(options?: TypeOptions<Stream>);
    protected handleError(type: string, { value }: Record<string, any>): string | undefined;
}
//# sourceMappingURL=stream_type.d.ts.map