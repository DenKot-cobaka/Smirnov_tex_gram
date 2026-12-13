import { demoOptions, demoRequest, demoState, useDemoListSuccess } from './demo.js';

const get = id => document.getElementById(id);
const status = get('status');
const retry = get('retry');
const optionList = get('options');
const recommendation = get('recommendation');
const selected = new Set();
const formatRent = new Intl.NumberFormat('ru-RU');
let options = [];
let role;
let editId;

function screen(id) {
  document.querySelectorAll('main > section').forEach(section => { section.hidden = section.id !== id; });
  status.textContent = '';
  retry.hidden = true;
  get('demo-next').hidden = true;
}

async function api(action, method = 'GET', body, id) {
  if (demoState) return demoRequest(action);
  const query = new URLSearchParams({ action });
  if (id) query.set('id', id);
  const result = await fetch(`/api/housing?${query}`, {
    method, headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await result.json();
  if (!result.ok) {
    if (result.status === 401 && action !== 'login') { role = undefined; get('logout').hidden = true; screen('login'); }
    throw new Error(data.error);
  }
  return data;
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function button(text, onClick) {
  const node = element('button', text, 'quiet');
  node.type = 'button';
  node.onclick = onClick;
  return node;
}

function summary(option) {
  return `${option.district} · ${formatRent.format(option.rent)} ₽/мес. · ${option.commute} мин до работы`;
}

function card(option) {
  const item = element('article', null, 'card');
  item.append(element('h2', option.title), element('p', summary(option)));
  if (role === 'reviewer') return item;
  const checkbox = element('input');
  checkbox.type = 'checkbox';
  checkbox.checked = selected.has(option.id);
  checkbox.addEventListener('change', () => {
    if (checkbox.checked && selected.size === 3) {
      checkbox.checked = false;
      status.textContent = 'Для одного сравнения выберите до трёх вариантов.';
      return;
    }
    status.textContent = '';
    if (checkbox.checked) selected.add(option.id); else selected.delete(option.id);
  });
  const label = element('label');
  label.append(checkbox, document.createTextNode(' Добавить в сравнение'));
  const controls = element('div', null, 'actions');
  controls.append(button('Изменить', () => edit(option)), button('Удалить', () => {
    if (demoState) return showDemoMessage('В демонстрации данные не меняются.', 'Открыть рабочий список', './');
    if (confirm(`Удалить «${option.title}»?`)) void busy(controls, async () => {
      await api('options', 'DELETE', undefined, option.id);
      selected.delete(option.id);
      await list();
      status.textContent = 'Вариант удалён.';
    });
  }));
  item.append(label, controls);
  return item;
}

async function list() {
  screen('list');
  get('role').textContent = role === 'reviewer' ? 'Проверяющий · просмотр вариантов' : 'Здесь хранятся варианты вашей семьи.';
  get('add').hidden = get('open-compare').hidden = role === 'reviewer';
  optionList.replaceChildren(element('p', 'Загружаем варианты…'));
  if (demoState?.screen === 'list' && demoState.state === 'loading') return;
  try {
    options = await api('options');
    for (const id of selected) if (!options.some(option => option.id === id)) selected.delete(id);
    optionList.replaceChildren(...(options.length ? options.map(card) : [element('p', 'Пока нет вариантов жилья.')]));
  } catch (error) {
    optionList.replaceChildren();
    status.textContent = error.message;
    retry.hidden = !role;
    retry.onclick = () => {
      if (demoState) useDemoListSuccess();
      void list();
    };
  }
}

function edit(option) {
  editId = option?.id;
  screen('edit');
  get('edit-title').textContent = option ? 'Изменить вариант' : 'Новый вариант';
  const form = get('edit-form');
  for (const name of ['title', 'district', 'rent', 'commute']) form.elements[name].value = option?.[name] ?? '';
  form.elements.title.focus();
}

async function busy(container, action, errorTarget = status) {
  const buttons = [...container.querySelectorAll('button')];
  buttons.forEach(node => { node.disabled = true; });
  try { await action(); } catch (error) { (role ? errorTarget : status).textContent = error.message; }
  finally { buttons.forEach(node => { node.disabled = false; }); }
}

async function start() {
  try {
    const user = await api('me');
    role = user.role;
    get('logout').hidden = false;
    await list();
  } catch (error) {
    screen('login');
    if (error.message !== 'Войдите в аккаунт.') status.textContent = error.message;
  }
}

get('login-form').onsubmit = event => {
  event.preventDefault();
  if (demoState) return showDemoMessage('Учебная форма открыта.', 'Перейти ко входу', './');
  const form = event.target;
  void busy(form, async () => {
    await api('login', 'POST', Object.fromEntries(new FormData(form)));
    form.reset();
    await start();
  });
};
get('logout').onclick = async () => {
  try {
    await api('logout', 'POST', {});
    selected.clear();
    role = undefined;
    get('logout').hidden = true;
    screen('login');
  } catch (error) { status.textContent = error.message; }
};
get('add').onclick = () => edit();
get('edit-form').addEventListener('invalid', event => {
  const field = event.target;
  field.setAttribute('aria-invalid', 'true');
  field.setAttribute('aria-describedby', 'status');
  status.textContent = `Проверьте поле «${field.labels[0].textContent.trim()}».`;
  field.addEventListener('input', () => {
    field.removeAttribute('aria-invalid');
    status.textContent = '';
  }, { once: true });
}, true);
get('edit-form').onsubmit = event => {
  event.preventDefault();
  if (demoState) return showDemoMessage('Учебный вариант сохранён.', 'К списку', '?screen=list&state=success');
  const form = event.target;
  void busy(form, async () => {
    const values = Object.fromEntries(new FormData(form));
    values.rent = Number(values.rent);
    values.commute = Number(values.commute);
    await api('options', editId ? 'PATCH' : 'POST', values, editId);
    await list();
  });
};
for (const node of document.querySelectorAll('.back')) node.onclick = () => {
  if (demoState) location.search = '?screen=list&state=success'; else void list();
};
function showCompare() {
  if (selected.size < 2) { status.textContent = 'Выберите хотя бы два варианта.'; return; }
  screen('compare');
  get('compare-list').replaceChildren(...options.filter(option => selected.has(option.id))
    .map(option => element('li', `${option.title}. ${summary(option)}`)));
  recommendation.textContent = '';
}
get('open-compare').onclick = showCompare;
get('compare-form').onsubmit = event => {
  event.preventDefault();
  if (demoState) return showDemoMessage('Откройте рабочий список, чтобы вызвать модель.', 'К рабочему списку', './');
  const form = event.target;
  recommendation.textContent = 'Сравниваем варианты…';
  void busy(form, async () => {
    const result = await api('compare', 'POST', { ids: [...selected], question: form.elements.question.value });
    const option = options.find(item => item.id === result.id);
    recommendation.textContent = option ? `${option.title}. ${result.reason}` : result.reason;
  }, recommendation);
};
function showDemoMessage(message, label, href) {
  status.textContent = message;
  const next = get('demo-next');
  next.hidden = false;
  next.textContent = label;
  next.href = href;
}

function showDemo() {
  get('demo-indicator').hidden = false;
  role = 'family';
  const { screen: target, state } = demoState;
  if (target === 'list') return list();
  if (target === 'edit') {
    edit(demoOptions()[0]);
    if (state === 'error') {
      const field = get('edit-form').elements.rent;
      field.value = '-1';
      field.setAttribute('aria-invalid', 'true');
      field.setAttribute('aria-describedby', 'status');
      field.addEventListener('input', () => field.removeAttribute('aria-invalid'), { once: true });
      return showDemoMessage('Укажите аренду больше нуля.', 'К списку', '?screen=list&state=success');
    }
    return showDemoMessage('Учебный вариант сохранён.', 'К списку', '?screen=list&state=success');
  }
  if (target === 'login') {
    screen('login');
    const message = state === 'error' ? 'Проверьте почту и пароль.' : 'Вход выполнен в учебном режиме.';
    return showDemoMessage(message, 'К рабочему входу', './');
  }
  options = demoOptions();
  options.forEach(option => selected.add(option.id));
  showCompare();
  get('compare-form').elements.question.value = 'Какой вариант дешевле?';
  recommendation.textContent = {
    loading: 'Сравниваем варианты…',
    error: 'Сервис модели недоступен. Сравните цены и время в списке выше.',
    timeout: 'Модель отвечает слишком долго. Вернитесь к списку и попробуйте ещё раз.',
    success: 'Митино. Вариант А дешевле на 7 000 ₽ в месяц.',
  }[state];
}

if (demoState) void showDemo(); else void start();
