/// <reference types="node" />
import { Transform } from 'stream';
/**
 *  Create a transform stream that consumes each chunk it receives
 *  and passes it to the reducer, which will return the new value
 *  for the stream. Once all chunks have been received the reduce
 *  stream provides the result of final call to the reducer to
 *  subscribers.
 */
export declare function createReduceStream(reducer: (acc: any, chunk: any, env: string) => any, initial: any): Transform;
