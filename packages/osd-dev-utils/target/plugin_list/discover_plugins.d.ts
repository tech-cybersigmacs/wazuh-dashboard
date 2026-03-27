export interface Plugin {
    id: string;
    relativeDir: string;
    relativeReadmePath?: string;
    readmeSnippet?: string;
    readmeAsciidocAnchor?: string;
}
export declare type Plugins = Plugin[];
export declare const discoverPlugins: (pluginsRootDir: string) => Plugins;
//# sourceMappingURL=discover_plugins.d.ts.map