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
}

async function api(action, method = 'GET', body, id) {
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
  try {
    options = await api('options');
    for (const id of selected) if (!options.some(option => option.id === id)) selected.delete(id);
    optionList.replaceChildren(...(options.length ? options.map(card) : [element('p', 'Пока нет вариантов жилья.')]));
  } catch (error) {
    optionList.replaceChildren();
    status.textContent = error.message;
    retry.hidden = !role;
    retry.onclick = list;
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
get('edit-form').onsubmit = event => {
  event.preventDefault();
  const form = event.target;
  void busy(form, async () => {
    const values = Object.fromEntries(new FormData(form));
    values.rent = Number(values.rent);
    values.commute = Number(values.commute);
    await api('options', editId ? 'PATCH' : 'POST', values, editId);
    await list();
  });
};
for (const node of document.querySelectorAll('.back')) node.onclick = list;
get('open-compare').onclick = () => {
  if (selected.size < 2) { status.textContent = 'Выберите хотя бы два варианта.'; return; }
  screen('compare');
  get('compare-list').replaceChildren(...options.filter(option => selected.has(option.id))
    .map(option => element('li', `${option.title}. ${summary(option)}`)));
  recommendation.textContent = '';
};
get('compare-form').onsubmit = event => {
  event.preventDefault();
  const form = event.target;
  recommendation.textContent = 'Сравниваем варианты…';
  void busy(form, async () => {
    const result = await api('compare', 'POST', { ids: [...selected], question: form.elements.question.value });
    const option = options.find(item => item.id === result.id);
    recommendation.textContent = option ? `${option.title}. ${result.reason}` : result.reason;
  }, recommendation);
};
void start();
