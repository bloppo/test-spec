/**
 * Content Loader Utility
 * Loads and parses markdown files for legal pages
 */

// Import markdown files as raw text using Vite's ?raw query
import tosContent from '../content/tos.md?raw';
import privacyContent from '../content/privacy.md?raw';

export interface ContentData {
  title: string;
  html: string;
  raw: string;
}

/**
 * Parse markdown content and extract title
 */
const parseMarkdownContent = (raw: string): ContentData => {
  // Extract title from first H1
  const titleMatch = raw.match(/^#\s+(.+)$/m);
  const title = titleMatch ? titleMatch[1] : 'Legal Document';
  
  return {
    title,
    html: raw, // In a real implementation, convert markdown to HTML
    raw,
  };
};

/**
 * Get content by type
 */
export const getContentByType = (type: 'tos' | 'privacy'): ContentData => {
  const content = type === 'tos' ? tosContent : privacyContent;
  return parseMarkdownContent(content);
};

/**
 * Cache for loaded content
 */
const contentCache = new Map<string, ContentData>();

export const getCachedContentSync = (type: 'tos' | 'privacy'): ContentData => {
  if (contentCache.has(type)) {
    return contentCache.get(type)!;
  }

  const content = getContentByType(type);
  contentCache.set(type, content);
  return content;
};

/**
 * Get cached content by type
 */
export const getCachedContent = async (type: 'tos' | 'privacy'): Promise<ContentData> => {
  return getCachedContentSync(type);
};


