import { housingInput, uuid } from './housing.js';

const fields = 'id,title,district,rent,commute,created_at';
const cookie = 'housing_session';

function send(status, value, headers = {}) {
  return Response.json(value, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...headers } });
}

async function json(req) {
  if (!/^application\/json(?:;|$)/i.test(req.headers.get('content-type') ?? '')) throw new InputError();
  const chunks = [];
  let length = 0;
  for await (const chunk of req.body ?? []) {
    const bytes = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    length += bytes.length;
    if (length > 4096) throw new InputError();
    chunks.push(bytes);
  }
  try { return JSON.parse(Buffer.concat(chunks, length).toString('utf8')); } catch { throw new InputError(); }
}

class InputError extends Error {}

async function supabase(path, { method = 'GET', token, body, prefer } = {}) {
  const headers = { apikey: process.env.SUPABASE_PUBLISHABLE_KEY, 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (prefer) headers.Prefer = prefer;
  const response = await fetch(new URL(path, process.env.SUPABASE_URL), {
    method, headers, body: body === undefined ? undefined : JSON.stringify(body), signal: AbortSignal.timeout(6000),
  });
  return { status: response.status, ok: response.ok, data: await response.json() };
}

function sessionHeader(token, age, url) {
  const secure = process.env.VERCEL || url.protocol === 'https:' ? '; Secure' : '';
  return `${cookie}=${token}; HttpOnly; SameSite=Strict; Path=/api/housing; Max-Age=${age}${secure}`;
}

export async function handleHousing(req) {
  try {
    const url = new URL(req.url);
    const action = url.searchParams.get('action') || 'options';
    const methods = { login: ['POST'], logout: ['POST'], me: ['GET'], options: ['GET', 'POST', 'PATCH', 'DELETE'], compare: ['POST'] };
    if (!Object.hasOwn(methods, action)) return send(404, { error: 'Операция не найдена.' });
    if (!methods[action].includes(req.method)) {
      return send(405, { error: 'Метод не поддерживается.' }, { Allow: methods[action].join(', ') });
    }
    const origin = req.headers.get('origin');
    if (req.method !== 'GET' && origin) {
      if (origin !== url.origin) return send(403, { error: 'Запрос должен идти из приложения.' });
    }
    if (action === 'logout') {
      return send(200, { ok: true }, { 'Set-Cookie': sessionHeader('', 0, url) });
    }
    if (!process.env.SUPABASE_URL || !process.env.SUPABASE_PUBLISHABLE_KEY) return send(503, { error: 'Для приложения ещё не настроена база Supabase.' });
    if (action === 'login') {
      const { email, password } = await json(req) ?? {};
      if (typeof email !== 'string' || !email.includes('@') || email.length > 254 ||
          typeof password !== 'string' || !password || password.length > 128) throw new InputError();
      const auth = await supabase('/auth/v1/token?grant_type=password', { method: 'POST', body: { email: email.trim(), password } });
      if (!auth.ok) return send(auth.status === 429 ? 429 : auth.status >= 500 ? 503 : 401, { error: 'Вход не выполнен. Проверьте данные или повторите позже.' });
      return send(200, { ok: true }, { 'Set-Cookie': sessionHeader(auth.data.access_token, Math.min(3600, auth.data.expires_in), url) });
    }
    const token = (req.headers.get('cookie') ?? '').match(/(?:^|;\s*)housing_session=([\w.-]+)/)?.[1];
    if (!token) return send(401, { error: 'Войдите в аккаунт.' });
    const auth = await supabase('/auth/v1/user', { token });
    if (auth.status >= 500) throw new Error('auth_service');
    if (!auth.ok) return send(401, { error: 'Сессия истекла. Войдите снова.' });
    const reviewer = auth.data.app_metadata?.housing_role === 'reviewer';
    if (action === 'me') return send(200, { role: reviewer ? 'reviewer' : 'family' });
    if (req.method !== 'GET' && reviewer) return send(403, { error: 'Проверяющему доступен просмотр.' });
    if (action === 'compare') return send(503, { error: 'Сравнение с моделью пока недоступно.' });
    const query = new URLSearchParams({ select: fields });
    if (req.method === 'GET') {
      query.set('order', 'created_at.desc,id.desc');
      query.set('limit', '100');
    }
    if (['PATCH', 'DELETE'].includes(req.method)) {
      const id = url.searchParams.get('id');
      if (!id || !uuid.test(id)) throw new InputError();
      query.set('id', `eq.${id}`);
    }
    const writes = ['POST', 'PATCH'].includes(req.method);
    const body = writes ? housingInput(await json(req)) : undefined;
    if (writes && !body) return send(400, { error: 'Проверьте название, район, аренду и время в пути.' });
    const result = await supabase(`/rest/v1/housing_options?${query}`, { method: req.method, token, body, prefer: 'return=representation' });
    if (result.status === 403) return send(403, { error: 'Нет разрешения на действие.' });
    if (!result.ok) throw new Error('housing_data');
    if (['PATCH', 'DELETE'].includes(req.method) && result.data.length === 0) return send(404, { error: 'Вариант недоступен.' });
    return send(req.method === 'POST' ? 201 : 200, result.data);
  } catch (error) {
    if (error instanceof InputError) return send(400, { error: 'Проверьте формат запроса.' });
    console.error('housing_request_failed', error.name, error.constructor === Error ? error.message : 'upstream');
    return send(503, { error: 'Сервис временно недоступен. Повторите позже.' });
  }
}
