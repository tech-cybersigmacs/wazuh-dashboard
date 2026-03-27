import { Type, TypeOptions } from './type';
export declare type Props = Record<string, Type<any>>;
export declare type NullableProps = Record<string, Type<any> | undefined | null>;
export declare type TypeOf<RT extends Type<any>> = RT['type'];
declare type OptionalProperties<Base extends Props> = Pick<Base, {
    [Key in keyof Base]: undefined extends TypeOf<Base[Key]> ? Key : never;
}[keyof Base]>;
declare type RequiredProperties<Base extends Props> = Pick<Base, {
    [Key in keyof Base]: undefined extends TypeOf<Base[Key]> ? never : Key;
}[keyof Base]>;
export declare type ObjectResultType<P extends Props> = Readonly<{
    [K in keyof OptionalProperties<P>]?: TypeOf<P[K]>;
} & {
    [K in keyof RequiredProperties<P>]: TypeOf<P[K]>;
}>;
declare type DefinedProperties<Base extends NullableProps> = Pick<Base, {
    [Key in keyof Base]: undefined extends Base[Key] ? never : null extends Base[Key] ? never : Key;
}[keyof Base]>;
declare type ExtendedProps<P extends Props, NP extends NullableProps> = Omit<P, keyof NP> & {
    [K in keyof DefinedProperties<NP>]: NP[K];
};
declare type ExtendedObjectType<P extends Props, NP extends NullableProps> = ObjectType<ExtendedProps<P, NP>>;
declare type ExtendedObjectTypeOptions<P extends Props, NP extends NullableProps> = ObjectTypeOptions<ExtendedProps<P, NP>>;
interface UnknownOptions {
    /**
     * Options for dealing with unknown keys:
     * - allow: unknown keys will be permitted
     * - ignore: unknown keys will not fail validation, but will be stripped out
     * - forbid (default): unknown keys will fail validation
     */
    unknowns?: 'allow' | 'ignore' | 'forbid';
}
export declare type ObjectTypeOptions<P extends Props = any> = TypeOptions<ObjectResultType<P>> & UnknownOptions;
export declare class ObjectType<P extends Props = any> extends Type<ObjectResultType<P>> {
    private props;
    private options;
    private propSchemas;
    constructor(props: P, options?: ObjectTypeOptions<P>);
    /**
     * Return a new `ObjectType` instance extended with given `newProps` properties.
     * Original properties can be deleted from the copy by passing a `null` or `undefined` value for the key.
     *
     * @example
     * How to add a new key to an object schema
     * ```ts
     * const origin = schema.object({
     *   initial: schema.string(),
     * });
     *
     * const extended = origin.extends({
     *   added: schema.number(),
     * });
     * ```
     *
     * How to remove an existing key from an object schema
     * ```ts
     * const origin = schema.object({
     *   initial: schema.string(),
     *   toRemove: schema.number(),
     * });
     *
     * const extended = origin.extends({
     *   toRemove: undefined,
     * });
     * ```
     *
     * How to override the schema's options
     * ```ts
     * const origin = schema.object({
     *   initial: schema.string(),
     * }, { defaultValue: { initial: 'foo' }});
     *
     * const extended = origin.extends({
     *   added: schema.number(),
     * }, { defaultValue: { initial: 'foo', added: 'bar' }});
     *
     * @remarks
     * `extends` only support extending first-level properties. It's currently not possible to perform deep/nested extensions.
     *
     * ```ts
     * const origin = schema.object({
     *   foo: schema.string(),
     *   nested: schema.object({
     *     a: schema.string(),
     *     b: schema.string(),
     *   }),
     * });
     *
     * const extended = origin.extends({
     *   nested: schema.object({
     *     c: schema.string(),
     *   }),
     * });
     *
     * // TypeOf<typeof extended> is `{ foo: string; nested: { c: string } }`
     * ```
     */
    extends<NP extends NullableProps>(newProps: NP, newOptions?: ExtendedObjectTypeOptions<P, NP>): ExtendedObjectType<P, NP>;
    protected handleError(type: string, { reason, value }: Record<string, any>): any;
    validateKey(key: string, value: any): any;
}
export {};
//# sourceMappingURL=object_type.d.ts.map