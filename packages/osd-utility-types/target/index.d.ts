import { PromiseType } from 'utility-types';
export { $Values, Assign, Class, Optional, Required } from 'utility-types';
/**
 * A type that may or may not be a `Promise`.
 */
export declare type MaybePromise<T> = T | Promise<T>;
/**
 * Converts a type to a `Promise`, unless it is already a `Promise`. Useful when proxying the return value of a possibly async function.
 */
export declare type ShallowPromise<T> = T extends Promise<infer U> ? Promise<U> : Promise<T>;
/**
 * Returns wrapped type of a `Promise`.
 */
export declare type UnwrapPromise<T extends Promise<any>> = PromiseType<T>;
/**
 * Returns wrapped type of a promise, or returns type as is, if it is not a promise.
 */
export declare type UnwrapPromiseOrReturn<T> = T extends Promise<infer U> ? U : T;
/**
 * Minimal interface for an object resembling an `Observable`.
 */
export interface ObservableLike<T> {
    subscribe(observer: (value: T) => void): void;
}
/**
 * Returns wrapped type of an observable.
 */
export declare type UnwrapObservable<T extends ObservableLike<any>> = T extends ObservableLike<infer U> ? U : never;
/**
 * Ensures T is of type X.
 */
export declare type Ensure<T, X> = T extends X ? T : never;
export interface RecursiveReadonlyArray<T> extends ReadonlyArray<RecursiveReadonly<T>> {
}
export declare type RecursiveReadonly<T> = T extends (...args: any) => any ? T : T extends any[] ? RecursiveReadonlyArray<T[number]> : T extends object ? Readonly<{
    [K in keyof T]: RecursiveReadonly<T[K]>;
}> : T;
/**
 * Returns types or array or object values.
 */
export declare type Values<T> = T extends any[] ? T[number] : T extends object ? T[keyof T] : never;
/**
 * Utility type for converting a union of types into an intersection.
 *
 * This is a bit of "black magic" that will interpret a Union type as an Intersection
 * type.  This is necessary in the case of distinguishing one collection from
 * another.
 */
export declare type UnionToIntersection<U> = (U extends any ? (k: U) => void : never) extends (k: infer I) => void ? I : never;
/**
 * Returns public keys of an object.
 */
export declare type PublicKeys<T> = keyof T;
/**
 * Returns an object with public keys only.
 */
export declare type PublicContract<T> = Pick<T, PublicKeys<T>>;
/**
 * Returns public method names
 */
export declare type MethodKeysOf<T> = {
    [K in keyof T]: T[K] extends (...args: any[]) => any ? K : never;
}[keyof T];
/**
 *  Returns an object with public methods only.
 */
export declare type PublicMethodsOf<T> = Pick<T, MethodKeysOf<T>>;
//# sourceMappingURL=index.d.ts.map