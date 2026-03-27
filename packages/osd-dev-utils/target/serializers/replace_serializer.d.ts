declare type Replacer = (substring: string, ...args: any[]) => string;
export declare function createReplaceSerializer(toReplace: string | RegExp, replaceWith: string | Replacer): {
    test: (v: any) => boolean;
    serialize: (v: any, ...rest: any[]) => any;
};
export {};
//# sourceMappingURL=replace_serializer.d.ts.map