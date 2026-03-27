/**
 * Unset a (potentially nested) key from given object.
 * This mutates the original object.
 *
 * @example
 * ```
 * unset(myObj, 'someRootProperty');
 * unset(myObj, 'some.nested.path');
 * ```
 */
export declare function unset<OBJ extends {
    [k: string]: any;
}>(obj: OBJ, atPath: string): void;
//# sourceMappingURL=unset.d.ts.map