import { describe, it, expect } from 'vitest';
import { formatPageData } from './page.js';
import { pageProperties } from './__fixtures__/notion.js';

describe('formatPageData', () => {
  it('reads the page title from the Nome property', () => {
    expect(formatPageData(pageProperties).pageTitle).toBe('E4 - O Individualista');
  });

  it('returns each text property as a [name, text] section', () => {
    expect(formatPageData(pageProperties).sections).toEqual([
      ['Resumo', 'Busca identidade.'],
      ['Medo', 'Não ter significado.'],
    ]);
  });

  it('skips empty text properties and non-text properties', () => {
    const names = formatPageData(pageProperties).sections.map(([name]) => name);

    expect(names).not.toContain('Vazio');
    expect(names).not.toContain('Hierarquia');
    expect(names).not.toContain('Nome');
  });

  it('returns no title and no sections for missing data', () => {
    expect(formatPageData(null)).toEqual({ pageTitle: false, sections: [] });
    expect(formatPageData(undefined)).toEqual({ pageTitle: false, sections: [] });
  });
});
