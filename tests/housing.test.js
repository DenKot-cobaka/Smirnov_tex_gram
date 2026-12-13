import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import { test } from 'node:test';
import { housingInput, modelResult } from '../lib/housing.js';
import handler from '../api/housing.js';

const sample = { title: 'Квартира', district: 'Митино', rent: 78000, commute: 50 };
const id = '7db01268-1692-4c12-8d15-fc4c364aec17';
const token = { cookie: 'housing_session=abc.def.ghi' };
const settings = { SUPABASE_URL: 'https://test.example', SUPABASE_PUBLISHABLE_KEY: 'example' };
process.env.SUPABASE_URL = settings.SUPABASE_URL;
process.env.SUPABASE_PUBLISHABLE_KEY = settings.SUPABASE_PUBLISHABLE_KEY;

async function call(action, method = 'GET', body, headers = {}, extra = '') {
  const req = Readable.from(body === undefined ? [] : [JSON.stringify(body)]);
  Object.assign(req, { url: `/api/housing?action=${action}${extra}`, method,
    headers: { 'content-type': 'application/json', host: 'localhost', ...headers } });
  const result = {};
  const res = { setHeader() {}, writeHead(code) { result.code = code; }, end(text) { result.data = JSON.parse(text); } };
  await handler(req, res);
  return result;
}

test('validates rent, required fields and strips a user-provided owner', () => {
  assert.deepEqual(housingInput({ ...sample, owner_id: id }), sample);
  for (const change of [{ rent: 0 }, { rent: '78000' }, { title: ' ' }, { commute: 301 }]) {
    assert.equal(housingInput({ ...sample, ...change }), null);
  }
});

test('accepts a known recommendation or no fit and rejects invented identifiers', () => {
  assert.deepEqual(modelResult('{"id":null,"reason":"Нет подходящих"}', []), { id: null, reason: 'Нет подходящих' });
  assert.equal(modelResult(`{"id":"${id}","reason":"Подходит"}`, []), null);
  assert.deepEqual(modelResult(`{"id":"${id}","reason":"Подходит"}`, [{ id }]), { id, reason: 'Подходит' });
});

test('guest cannot read and another origin cannot write', async () => {
  assert.equal((await call('options')).code, 401);
  assert.equal((await call('options', 'POST', sample, { origin: 'https://another.example' })).code, 403);
});

test('reviewer reads but cannot write and family writes with its own session', async t => {
  let role = 'reviewer';
  const fetchMock = t.mock.method(globalThis, 'fetch', async (url, request) => {
    if (url.pathname === '/auth/v1/user') return Response.json({ app_metadata: { housing_role: role } });
    assert.equal(request.headers.Authorization, 'Bearer abc.def.ghi');
    if (request.method === 'POST' || request.method === 'PATCH') assert.deepEqual(JSON.parse(request.body), sample);
    if (request.method === 'DELETE') assert.equal(url.searchParams.get('id'), `eq.${id}`);
    return Response.json([{ ...sample, id }]);
  });
  assert.equal((await call('options', 'GET', undefined, token)).code, 200);
  assert.equal((await call('options', 'POST', sample, token)).code, 403);
  assert.equal(fetchMock.mock.callCount(), 3);
  role = 'family';
  assert.equal((await call('options', 'POST', { ...sample, rent: -1 }, token)).code, 400);
  assert.equal((await call('options', 'POST', sample, token)).code, 201);
  assert.equal((await call('options', 'PATCH', sample, token, `&id=${id}`)).data[0].id, id);
  assert.equal((await call('options', 'DELETE', undefined, token, `&id=${id}`)).code, 200);
  assert.equal((await call('compare', 'POST', { question: '', ids: [] }, token)).code, 400);
});
