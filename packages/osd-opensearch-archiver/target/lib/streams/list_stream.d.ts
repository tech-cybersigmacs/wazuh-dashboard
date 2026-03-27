/// <reference types="node" />
import { Readable } from 'stream';
/**
 *  Create a Readable stream that provides the items
 *  from a list as objects to subscribers
 */
export declare function createListStream(items?: any | any[]): Readable;
