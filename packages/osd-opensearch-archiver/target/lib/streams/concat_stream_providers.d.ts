/// <reference types="node" />
import { PassThrough, TransformOptions } from 'stream';
/**
 *  Write the data and errors from a list of stream providers
 *  to a single stream in order. Stream providers are only
 *  called right before they will be consumed, and only one
 *  provider will be active at a time.
 */
export declare function concatStreamProviders(sourceProviders: Array<() => NodeJS.ReadableStream>, options?: TransformOptions): PassThrough;
