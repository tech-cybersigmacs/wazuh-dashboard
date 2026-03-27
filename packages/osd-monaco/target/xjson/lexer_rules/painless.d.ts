import { monaco } from '../../monaco';
export declare const ID = "painless";
/**
 * Extends the default type for a Monarch language so we can use
 * attribute references (like @keywords to reference the keywords list)
 * in the defined tokenizer
 */
interface Language extends monaco.languages.IMonarchLanguage {
    default: string;
    brackets: any;
    keywords: string[];
    symbols: RegExp;
    escapes: RegExp;
    digits: RegExp;
    primitives: string[];
    octaldigits: RegExp;
    binarydigits: RegExp;
    constants: string[];
    operators: string[];
}
export declare const lexerRules: Language;
export {};
