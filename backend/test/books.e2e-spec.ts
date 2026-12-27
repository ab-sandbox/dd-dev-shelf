import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

describe('POST /books (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  describe('valid payloads', () => {
    it('creates a book and trims the title and author', async () => {
      const response = await request(app.getHttpServer())
        .post('/books')
        .send({
          title: '  The Pragmatic Programmer  ',
          author: '  Andrew Hunt ',
        })
        .expect(201);

      expect(response.body).toMatchObject({
        title: 'The Pragmatic Programmer',
        author: 'Andrew Hunt',
      });
      expect(typeof response.body.id).toBe('string');

      const catalog = await request(app.getHttpServer())
        .get('/books')
        .expect(200);
      expect(catalog.body).toEqual([response.body]);
    });
  });

  describe('invalid payloads', () => {
    const invalidBodies: Array<[string, unknown]> = [
      ['a missing title', { author: 'Andrew Hunt' }],
      ['a missing author', { title: 'The Pragmatic Programmer' }],
      ['a null title', { title: null, author: 'Andrew Hunt' }],
      ['a null author', { title: 'The Pragmatic Programmer', author: null }],
      ['a numeric title', { title: 42, author: 'Andrew Hunt' }],
      ['an object author', { title: 'The Pragmatic Programmer', author: {} }],
      ['an empty title', { title: '', author: 'Andrew Hunt' }],
      [
        'a whitespace-only author',
        { title: 'The Pragmatic Programmer', author: '   ' },
      ],
      [
        'an array body',
        [{ title: 'The Pragmatic Programmer', author: 'Andrew Hunt' }],
      ],
      ['a null body', null],
    ];

    it.each(invalidBodies)('rejects %s with 400', async (_label, body) => {
      await request(app.getHttpServer()).post('/books').send(body).expect(400);
    });

    it('leaves the catalog unchanged after rejecting a request', async () => {
      const before = await request(app.getHttpServer())
        .get('/books')
        .expect(200);
      expect(before.body).toEqual([]);

      await request(app.getHttpServer())
        .post('/books')
        .send({ title: '   ', author: 'Andrew Hunt' })
        .expect(400);

      const after = await request(app.getHttpServer())
        .get('/books')
        .expect(200);
      expect(after.body).toEqual(before.body);
    });
  });
});
