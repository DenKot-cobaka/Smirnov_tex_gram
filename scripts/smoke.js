import assert from 'node:assert/strict';

const base = process.env.SMOKE_URL || 'http://127.0.0.1:3000';
const created = [];
async function call(action, expected, { method = 'GET', body, session, id } = {}) {
  const url = new URL('/api/housing', base);
  url.searchParams.set('action', action);
  if (id) url.searchParams.set('id', id);
  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (session) headers.Cookie = session;
  const response = await fetch(url, { method, headers, body: body === undefined ? undefined : JSON.stringify(body), signal: AbortSignal.timeout(20000) });
  const value = await response.json();
  assert.equal(response.status, expected, `${method} ${action}: ${value.error ?? response.status}`);
  return { value, session: response.headers.get('set-cookie')?.split(';')[0] };
}
async function login(account) {
  const email = process.env[`${account}_EMAIL`];
  const password = process.env[`${account}_PASSWORD`];
  assert(email && password, `Missing test credentials for ${account}`);
  return (await call('login', 200, { method: 'POST', body: { email, password } })).session;
}
const row = { title: 'Временная проверка CRUD', district: 'Митино', rent: 78000, commute: 50 };
await call('options', 401);
const a = await login('FAMILY_A');
const b = await login('FAMILY_B');
const reviewer = await login('REVIEWER');
try {
  assert.equal((await call('me', 200, { session: a })).value.role, 'family');
  assert.equal((await call('me', 200, { session: reviewer })).value.role, 'reviewer');
  const { value: [saved] } = await call('options', 201, { session: a, method: 'POST', body: row });
  created.push(saved.id);
  assert((await call('options', 200, { session: a })).value.some(entry => entry.id === saved.id));
  assert(!(await call('options', 200, { session: b })).value.some(entry => entry.id === saved.id));
  assert((await call('options', 200, { session: reviewer })).value.some(entry => entry.id === saved.id));
  await call('options', 403, { session: reviewer, method: 'POST', body: row });
  await call('options', 404, { session: b, method: 'PATCH', id: saved.id, body: row });
  await call('options', 400, { session: a, method: 'POST', body: { ...row, rent: -1 } });
  const revised = { ...row, rent: 79000 };
  const { value: [updated] } = await call('options', 200, { session: a, method: 'PATCH', id: saved.id, body: revised });
  assert.equal(updated.id, saved.id);
  assert.equal(updated.rent, revised.rent);
  if (process.env.SMOKE_LLM === '1') {
    const { value: [second] } = await call('options', 201, {
      session: a, method: 'POST', body: { ...row, title: 'Временная проверка LLM', rent: 98000 },
    });
    created.push(second.id);
    const reloaded = (await call('options', 200, { session: a })).value;
    assert([saved.id, second.id].every(id => reloaded.some(entry => entry.id === id)));
    const { value: recommendation } = await call('compare', 200, {
      session: a, method: 'POST', body: { ids: [saved.id, second.id], question: 'У какого из выбранных вариантов минимальная аренда?' },
    });
    assert.equal(recommendation.id, saved.id);
    assert(recommendation.reason.length > 0);
    await call('options', 200, { session: a, method: 'DELETE', id: second.id });
    created.pop();
    console.log('PASS: two saved options, reloaded list and live recommendation');
  }
  await call('options', 200, { session: a, method: 'DELETE', id: saved.id });
  assert(!(await call('options', 200, { session: a })).value.some(entry => entry.id === saved.id));
  created.pop();
  await call('logout', 200, { session: a, method: 'POST', body: {} });
  console.log('PASS: guest 401, both roles, owner RLS, reviewer read-only, CRUD, validation and logout');
} finally {
  for (const id of created) await call('options', 200, { session: a, method: 'DELETE', id });
}
