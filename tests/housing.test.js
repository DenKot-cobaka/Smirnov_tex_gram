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

test('Token Harbor uses its own key and returns a recommendation from the supplied variants', async t => {
  t.mock.method(globalThis, 'fetch', async (url, request) => {
    if (url.pathname === '/auth/v1/user') return Response.json({ app_metadata: {} });
    if (url.pathname === '/rest/v1/housing_options') return Response.json([{ id }, { id: otherId }]);
    if (url.pathname === '/rest/v1/rpc/take_housing_llm_slot') return Response.json(true);
    assert.equal(url, 'https://tokenharbor.ai/v1/chat/completions');
    assert.equal(request.headers.Authorization, 'Bearer token-harbor-test');
    assert.equal(request.redirect, 'error');
    assert.equal(JSON.parse(request.body).model, 'mimo-v2.6-flash:free');
    return Response.json({ choices: [{ message: { content: JSON.stringify({ id, reason: 'Аренда дешевле' }) } }] });
  });
  const otherId = '8a01c7bc-0755-49f9-90f4-4a56e50d1a26';
  const oldSettings = { TOKENHARBOR_API_KEY: process.env.TOKENHARBOR_API_KEY, TOKENHARBOR_MODEL: process.env.TOKENHARBOR_MODEL };
  t.after(() => {
    for (const [name, value] of Object.entries(oldSettings)) {
      if (value === undefined) delete process.env[name]; else process.env[name] = value;
    }
  });
  process.env.TOKENHARBOR_API_KEY = 'token-harbor-test';
  delete process.env.TOKENHARBOR_MODEL;
  const result = await call('compare', 'POST', { question: 'Минимальная аренда', ids: [id, otherId] }, token);
  assert.deepEqual(result, { code: 200, data: { id, reason: 'Аренда дешевле' } });
});

test('preserves a Russian title when a UTF-8 character is split across chunks', async t => {
  const encoded = Buffer.from(JSON.stringify(sample));
  const split = encoded.indexOf(Buffer.from('К')) + 1;
  t.mock.method(globalThis, 'fetch', async (url, request) => {
    if (url.pathname === '/auth/v1/user') return Response.json({ app_metadata: {} });
    return Response.json([{ ...JSON.parse(request.body), id }]);
  });
  const req = Readable.from([encoded.subarray(0, split), encoded.subarray(split)]);
  Object.assign(req, {
    url: '/api/housing?action=options', method: 'POST',
    headers: { 'content-type': 'application/json', host: 'localhost', ...token },
  });
  const result = {};
  const res = { writeHead(code) { result.code = code; }, end(text) { result.data = JSON.parse(text); } };
  await handler(req, res);
  assert.equal(result.code, 201);
  assert.equal(result.data[0].title, sample.title);
});
