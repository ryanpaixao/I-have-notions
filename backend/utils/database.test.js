import { describe, it, expect } from 'vitest';
import { databaseReqParams, groupByType } from './database.js';
import { databasePage } from './__fixtures__/notion.js';

describe('databaseReqParams', () => {
  it('turns a Hierarquia query into a Notion select filter', () => {
    expect(databaseReqParams({ Hierarquia: 'Tipo' })).toEqual({
      filter: { property: 'Hierarquia', select: { equals: 'Tipo' } },
    });
  });

  it('ignores query keys it does not know', () => {
    expect(databaseReqParams({ foo: 'bar' })).toEqual({});
  });

  it('returns no params for an empty or missing query', () => {
    expect(databaseReqParams({})).toEqual({});
    expect(databaseReqParams(undefined)).toEqual({});
    expect(databaseReqParams(null)).toEqual({});
  });
});

describe('groupByType', () => {
  it('returns a key for every type, E1 through E9, even when empty', () => {
    const result = groupByType([]);

    expect(Object.keys(result)).toEqual(['E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7', 'E8', 'E9']);
    Object.values(result).forEach((pages) => expect(pages).toEqual([]));
  });

  it('puts each page under the type in its title', () => {
    const result = groupByType([
      databasePage('id-1', 'E1 - O Perfeccionista'),
      databasePage('id-4', 'E4 - O Individualista'),
    ]);

    expect(result.E1).toEqual([{ id: 'id-1', title: 'E1 - O Perfeccionista' }]);
    expect(result.E4).toEqual([{ id: 'id-4', title: 'E4 - O Individualista' }]);
    expect(result.E2).toEqual([]);
  });

  it('keeps several pages of the same type together', () => {
    const result = groupByType([
      databasePage('a', 'E7 Autopreservação'),
      databasePage('b', 'E7 Social'),
    ]);

    expect(result.E7.map((page) => page.id)).toEqual(['a', 'b']);
  });

  it('skips pages with no title instead of crashing', () => {
    const result = groupByType([databasePage('untitled'), databasePage('id-3', 'E3')]);

    expect(result.E3).toEqual([{ id: 'id-3', title: 'E3' }]);
    Object.values(result).forEach((pages) =>
      expect(pages.some((page) => page.id === 'untitled')).toBe(false),
    );
  });
});
