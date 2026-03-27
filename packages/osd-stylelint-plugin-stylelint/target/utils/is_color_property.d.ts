import { Rule, Declaration } from 'postcss';
/**
 * This is intended to check a list of defined properties
 * within a style and see if it's potentially modifying a property
 * that can have a color. Stylelint crawls styles and will check
 * each one, therefore this is to optimize the linter to
 * skip any property that does not impact colors.
 */
/**
 * Checks if a given CSS property potentially modifies a color.
 * @param prop - The CSS property to check.
 * @returns A boolean indicating whether the property can impact colors.
 */
export declare const isColorProperty: (prop: string) => boolean;
/**
 * Gets the parent rule of a declaration if the declaration is a color property.
 * @param decl - The CSS declaration.
 * @returns The parent rule if the declaration is a color property, otherwise undefined.
 */
export declare const getColorPropertyParent: (decl: Declaration) => Rule | undefined;
//# sourceMappingURL=is_color_property.d.ts.map