import { Answers } from './ask_questions';
/**
 * Stream all the files from the template directory, ignoring
 * certain files based on the answers, process the .ejs templates
 * to the output files they represent, renaming the .ejs files to
 * remove that extension, then run every file through prettier
 * before writing the files to the output directory.
 */
export declare function renderTemplates({ outputDir, answers, }: {
    outputDir: string;
    answers: Answers;
}): Promise<void>;
//# sourceMappingURL=render_template.d.ts.map