import { BadRequestException } from '@nestjs/common';
import { describe, expect, it } from 'vitest';
import { CreateBookPipe } from './create-book.pipe.js';

describe('CreateBookPipe', () => {
  const pipe = new CreateBookPipe();

  it('trims the title and author', () => {
    expect(
      pipe.transform({
        title: '  The Pragmatic Programmer ',
        author: ' Andrew Hunt  ',
      }),
    ).toEqual({ title: 'The Pragmatic Programmer', author: 'Andrew Hunt' });
  });

  it.each([
    ['a non-object body', 'not-an-object'],
    ['a null body', null],
    ['an array body', []],
    ['a missing title', { author: 'Andrew Hunt' }],
    ['a missing author', { title: 'The Pragmatic Programmer' }],
    ['a null title', { title: null, author: 'Andrew Hunt' }],
    ['a numeric title', { title: 42, author: 'Andrew Hunt' }],
    ['an empty title', { title: '', author: 'Andrew Hunt' }],
    [
      'a whitespace-only author',
      { title: 'The Pragmatic Programmer', author: '   ' },
    ],
  ])('rejects %s', (_label, value) => {
    expect(() => pipe.transform(value)).toThrow(BadRequestException);
  });
});
