export declare class SlugUtil {
    static generate(text: string): string;
    static isValid(slug: string): boolean;
    static makeUnique(baseSlug: string, existingSlugs: string[]): string;
}
