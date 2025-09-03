/**
 * Utility for generating URL-friendly slugs from text
 */
export class SlugUtil {
  /**
   * Generates a URL-friendly slug from the given text
   * @param text The text to convert to a slug
   * @returns A lowercase, hyphenated slug with no special characters
   */
  static generate(text: string): string {
    if (!text?.trim()) {
      throw new Error('Text cannot be empty for slug generation');
    }

    return text
      .trim()
      .toLowerCase()
      // Replace accented characters with their base equivalents
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      // Replace spaces and underscores with hyphens
      .replace(/[\s_]+/g, '-')
      // Remove all non-alphanumeric characters except hyphens
      .replace(/[^a-z0-9-]/g, '')
      // Remove multiple consecutive hyphens
      .replace(/-+/g, '-')
      // Remove leading and trailing hyphens
      .replace(/^-+|-+$/g, '');
  }

  /**
   * Validates if a string is a valid slug format
   * @param slug The slug to validate
   * @returns True if the slug is valid, false otherwise
   */
  static isValid(slug: string): boolean {
    if (!slug?.trim()) {
      return false;
    }

    // Valid slug: lowercase letters, numbers, and hyphens only
    // Cannot start or end with hyphen, no consecutive hyphens
    const slugRegex = /^[a-z0-9]+(-[a-z0-9]+)*$/;
    return slugRegex.test(slug);
  }

  /**
   * Generates a unique slug by appending a suffix if needed
   * @param baseSlug The base slug to make unique
   * @param existingSlugs Array of existing slugs to check against
   * @returns A unique slug
   */
  static makeUnique(baseSlug: string, existingSlugs: string[]): string {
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
