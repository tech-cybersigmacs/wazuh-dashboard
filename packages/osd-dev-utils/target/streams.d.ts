/// <reference types="node" />
import { Transform } from 'stream';
import File from 'vinyl';
interface BufferedFile extends File {
    contents: Buffer;
    isDirectory(): false;
}
/**
 * Create a transform stream that processes Vinyl fs streams and
 * calls a function for each file, allowing the function to either
 * mutate the file, replace it with another file (return a new File
 * object), or drop it from the stream (return null)
 */
export declare const transformFileStream: (fn: (file: BufferedFile) => File | void | null | Promise<File | void | null>) => Transform;
export {};
//# sourceMappingURL=streams.d.ts.map