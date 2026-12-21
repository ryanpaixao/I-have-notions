import { describe, it, expect } from 'vitest';
import { formatBlockChildrenData } from './block.js';
import { paragraphBlock, headingBlock } from './__fixtures__/notion.js';

describe('formatBlockChildrenData', () => {
  it('returns the plain text of each paragraph, in order', () => {
    const blocks = [paragraphBlock('Primeiro.'), paragraphBlock('Segundo.')];

    expect(formatBlockChildrenData(blocks)).toEqual(['Primeiro.', 'Segundo.']);
  });

  it('returns each rich_text segment of a paragraph as its own entry', () => {
    // Notion splits a paragraph into segments wherever the formatting changes.
    const blocks = [paragraphBlock('Texto ', 'em negrito', ' e normal.')];

    expect(formatBlockChildrenData(blocks)).toEqual(['Texto ', 'em negrito', ' e normal.']);
  });

  it('skips empty paragraphs', () => {
    const blocks = [paragraphBlock(), paragraphBlock('Conteúdo.')];

    expect(formatBlockChildrenData(blocks)).toEqual(['Conteúdo.']);
  });

  it('skips non-paragraph blocks such as headings', () => {
    // Documents current behavior: only paragraphs are rendered (see README).
    const blocks = [headingBlock('Título'), paragraphBlock('Corpo.')];

    expect(formatBlockChildrenData(blocks)).toEqual(['Corpo.']);
  });

  it('returns an empty array for input that is not an array', () => {
    expect(formatBlockChildrenData(undefined)).toEqual([]);
    expect(formatBlockChildrenData(null)).toEqual([]);
    expect(formatBlockChildrenData({})).toEqual([]);
  });
});
