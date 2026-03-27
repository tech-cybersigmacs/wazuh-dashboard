/// <reference types="node" />
import { Transform } from 'stream';
export declare function createMapStream<T = any>(fn: (chunk: any, i: number) => T | Promise<T>): Transform;
