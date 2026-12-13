const query = new URLSearchParams(location.search);
const states = {
  list: ['loading', 'empty', 'error', 'success'],
  edit: ['error', 'success'],
  login: ['error', 'success'],
  compare: ['loading', 'error', 'timeout', 'success'],
};
const screen = query.has('llm') ? 'compare' : query.get('screen');
const state = query.get('llm') ?? query.get('state');
export const demoState = Object.hasOwn(states, screen) && states[screen].includes(state) ? { screen, state } : null;

const options = [
  { id: 'm', title: 'А · Двухкомнатная', district: 'Митино', rent: 78000, commute: 50 },
  { id: 'h', title: 'Б · У парка', district: 'Хорошёво', rent: 85000, commute: 35 },
];
let listPreview = demoState?.screen === 'list' ? demoState.state : 'success';

export function useDemoListSuccess() {
  listPreview = 'success';
}

export function demoOptions() {
  return listPreview === 'empty' ? [] : options;
}

export async function demoRequest(action) {
  if (action === 'options' && listPreview === 'error') throw new Error('Варианты временно недоступны. Нажмите «Повторить».');
  return structuredClone(demoOptions());
}
