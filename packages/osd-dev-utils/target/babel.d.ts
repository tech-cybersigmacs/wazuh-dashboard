import File from 'vinyl';
/**
 * Returns a promise that resolves when the file has been
 * mutated so the contents of the file are tranformed with
 * babel, include inline sourcemaps, and the filename has
 * been updated to use .js.
 *
 * If the file was previously transformed with this function
 * the promise will just resolve immediately.
 */
export declare function transformFileWithBabel(file: File): Promise<void>;
//# sourceMappingURL=babel.d.ts.map