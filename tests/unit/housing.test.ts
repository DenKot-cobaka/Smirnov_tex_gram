import { afterEach, expect, test, vi } from 'vitest';
import { handleHousing } from '@/lib/housing-api.js';
import { housingInput, modelResult } from '@/lib/housing.js';

const sample = { title: 'Квартира', district: 'Митино', rent: 78000, commute: 50 };
const id = '7db01268-1692-4c12-8d15-fc4c364aec17';
const cookie = 'housing_session=abc.def.ghi';

function settings() {
  vi.stubEnv('SUPABASE_URL', 'https://test.example');
  vi.stubEnv('SUPABASE_PUBLISHABLE_KEY', 'example');
}

function request(action: string, method = 'GET', body?: unknown, overrides?: Record<string, string>, suffix = '') {
  return new Request(`https://test.example/api/housing?action=${action}${suffix}`, {
    method, headers: { 'Content-Type': 'application/json', ...overrides },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

test('валидация отклоняет неправильные данные и не принимает владельца из формы', () => {
  expect(housingInput({ ...sample, owner_id: id })).toEqual(sample);
  expect(housingInput({ ...sample, rent: 0 })).toBeNull();
  expect(housingInput({ ...sample, commute: 301 })).toBeNull();
});

test('разрешены только переданные ID или ответ без выбора', () => {
  expect(modelResult(JSON.stringify({ id: null, reason: 'Пусто' }), [])).toEqual({ id: null, reason: 'Пусто' });
  expect(modelResult(JSON.stringify({ id, reason: 'Подходит' }), [])).toBeNull();
});

test('гость не читает данные, запрос с другого origin не выполняет запись', async () => {
  settings();
  expect((await handleHousing(request('options'))).status).toBe(401);
  expect((await handleHousing(request('options', 'POST', sample, { origin: 'https://another.example' }))).status).toBe(403);
});

test('проверяющий читает, а семья передаёт своей записи собственную сессию', async () => {
  settings();
  let role = 'reviewer';
  const upstream = vi.fn(async (url: URL, init: RequestInit) => {
    if (url.pathname === '/auth/v1/user') return Response.json({ app_metadata: { housing_role: role } });
    expect(new Headers(init.headers).get('Authorization')).toBe('Bearer abc.def.ghi');
    const body = init.body ? JSON.parse(String(init.body)) : sample;
    return Response.json([{ ...body, id }]);
  });
  vi.stubGlobal('fetch', upstream);
  expect((await handleHousing(request('options', 'GET', undefined, { cookie }))).status).toBe(200);
  expect((await handleHousing(request('options', 'POST', sample, { cookie }))).status).toBe(403);
  expect(upstream).toHaveBeenCalledTimes(3);
  role = 'family';
  expect((await handleHousing(request('options', 'POST', { ...sample, rent: -1 }, { cookie }))).status).toBe(400);
  expect((await handleHousing(request('options', 'POST', sample, { cookie }))).status).toBe(201);
  const changed = await handleHousing(request('options', 'PATCH', { ...sample, rent: 80000 }, { cookie }, `&id=${id}`));
  expect((await changed.json())[0]).toMatchObject({ id, rent: 80000 });
  expect((await handleHousing(request('options', 'DELETE', undefined, { cookie }, `&id=${id}`))).status).toBe(200);
});

test('название на русском сохраняется при разделении байтов символа', async () => {
  settings();
  vi.stubGlobal('fetch', async (url: URL, init: RequestInit) => url.pathname === '/auth/v1/user'
    ? Response.json({ app_metadata: {} })
    : Response.json([{ ...JSON.parse(String(init.body)), id }]));
  const bytes = Buffer.from(JSON.stringify(sample));
  const split = bytes.indexOf(Buffer.from('К')) + 1;
  const body = new ReadableStream({ start(controller) {
    controller.enqueue(bytes.subarray(0, split));
    controller.enqueue(bytes.subarray(split));
    controller.close();
  }});
  const req = new Request('https://test.example/api/housing?action=options', {
    method: 'POST', headers: { 'Content-Type': 'application/json', cookie }, body, duplex: 'half',
  } as RequestInit & { duplex: 'half' });
  const result = await handleHousing(req);
  expect(result.status).toBe(201);
  expect((await result.json())[0].title).toBe(sample.title);
});
