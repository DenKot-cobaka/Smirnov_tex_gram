import assert from 'node:assert/strict';

const base = process.env.SUPABASE_URL;
const apikey = process.env.SUPABASE_PUBLISHABLE_KEY;
assert(base && apikey, 'Missing Supabase connection settings');
async function request(path, { method = 'GET', token, body } = {}) {
  const headers = { apikey, 'Content-Type': 'application/json', Prefer: 'return=representation' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(new URL(path, base), {
    method, headers, body: body === undefined ? undefined : JSON.stringify(body), signal: AbortSignal.timeout(12000),
  });
  return { status: response.status, data: await response.json() };
}
async function login(account) {
  const email = process.env[`${account}_EMAIL`];
  const password = process.env[`${account}_PASSWORD`];
  assert(email && password, `Missing test credentials for ${account}`);
  const result = await request('/auth/v1/token?grant_type=password', { method: 'POST', body: { email, password } });
  assert.equal(result.status, 200);
  return result.data.access_token;
}
function report(name, { status, data }) {
  const body = Array.isArray(data) ? `${data.length} rows` : data.code || 'role unchanged';
  console.log(`${name}: ${status}, ${body}`);
}
const collection = '/rest/v1/housing_options';
const a = await login('FAMILY_A');
const b = await login('FAMILY_B');
const reviewer = await login('REVIEWER');
const sample = { title: 'Временная проверка RLS', district: 'Митино', rent: 78000, commute: 50 };
const creation = await request(collection, { method: 'POST', token: a, body: sample });
assert.equal(creation.status, 201);
const item = `${collection}?id=eq.${creation.data[0].id}`;
try {
  const anonymous = await request(item);
  assert([401, 403].includes(anonymous.status));
  report('guest select', anonymous);
  const owner = await request(item, { token: a });
  assert.equal(owner.status, 200);
  assert.equal(owner.data[0].title, sample.title);
  report('owner select', owner);
  const foreign = await request(item, { token: b });
  assert.equal(foreign.status, 200);
  assert.deepEqual(foreign.data, []);
  report('other family select', foreign);
  const foreignPatch = await request(item, { method: 'PATCH', token: b, body: { rent: 1 } });
  assert.equal(foreignPatch.status, 200);
  assert.deepEqual(foreignPatch.data, []);
  report('other family update', foreignPatch);
  const supervisor = await request(item, { token: reviewer });
  assert.equal(supervisor.status, 200);
  assert.equal(supervisor.data[0].rent, sample.rent);
  report('reviewer select', supervisor);
  const invalid = await request(item, { method: 'PATCH', token: a, body: { rent: -1 } });
  assert.equal(invalid.status, 400);
  assert.equal(invalid.data.code, '23514');
  report('invalid price', invalid);
  const roleEdit = await request('/auth/v1/user', { method: 'PUT', token: b, body: { app_metadata: { housing_role: 'reviewer' } } });
  const roleAfter = await request('/auth/v1/user', { token: b });
  assert.equal(roleAfter.status, 200);
  assert.notEqual(roleAfter.data.app_metadata.housing_role, 'reviewer');
  report('self-promotion', roleEdit);
  assert.deepEqual((await request(item, { token: b })).data, []);
  assert.equal((await request(item, { token: a })).data[0].rent, sample.rent);
} finally {
  const cleanup = await request(item, { method: 'DELETE', token: a });
  assert.equal(cleanup.status, 200);
  assert.equal(cleanup.data.length, 1);
}
