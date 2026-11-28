import { describe, expect, it } from 'vitest';
import { extractWikiLinks, findBacklinks } from './noteLinks';

describe('note links', () => {
  it('extracts wiki links and finds backlinks', () => {
    const target = { id: 'a', title: 'SQL joins', body: '' };
    const source = { id: 'b', title: 'Database study', body: 'Review [[SQL joins]] and [[Indexes]].' };
    expect(extractWikiLinks(source.body)).toEqual(['SQL joins', 'Indexes']);
    expect(findBacklinks(target, [target, source])).toEqual([source]);
  });
});
