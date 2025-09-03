"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SlugUtil = void 0;
class SlugUtil {
    static generate(text) {
        if (!text?.trim()) {
            throw new Error('Text cannot be empty for slug generation');
        }
        return text
            .trim()
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[\s_]+/g, '-')
            .replace(/[^a-z0-9-]/g, '')
            .replace(/-+/g, '-')
            .replace(/^-+|-+$/g, '');
    }
    static isValid(slug) {
        if (!slug?.trim()) {
            return false;
        }
        const slugRegex = /^[a-z0-9]+(-[a-z0-9]+)*$/;
        return slugRegex.test(slug);
    }
    static makeUnique(baseSlug, existingSlugs) {
        if (!existingSlugs.includes(baseSlug)) {
            return baseSlug;
        }
        let counter = 1;
        let uniqueSlug = `${baseSlug}-${counter}`;
        while (existingSlugs.includes(uniqueSlug)) {
            counter++;
            uniqueSlug = `${baseSlug}-${counter}`;
        }
        return uniqueSlug;
    }
}
exports.SlugUtil = SlugUtil;
//# sourceMappingURL=slug.util.js.map