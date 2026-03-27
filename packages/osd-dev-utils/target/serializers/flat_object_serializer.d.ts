/**
 * The serializer flattens objects into dotified key-value pairs, each on a line, and
 * sorts them to aid in diff-ing.
 *
 * Example:
 * { K: ["a", "b", { X: 1n }], Y: 1}
 *
 * Serialized:
 * K.0 = "a"
 * K.1 = "b"
 * K.2.X = 1n
 * Y = 1
 */
export declare const flatObjectSerializer: {
    test: (value: any) => boolean;
    serialize: (value: any) => string;
};
//# sourceMappingURL=flat_object_serializer.d.ts.map