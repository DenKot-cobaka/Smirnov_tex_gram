'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { HousingCard, housingSummary } from './cards';
import { CompareForm, HousingForm, LoginForm } from './forms';

const examples = [
  { id: 'm', title: 'А · Двухкомнатная', district: 'Митино', rent: 78000, commute: 50 },
  { id: 'h', title: 'Б · У парка', district: 'Хорошёво', rent: 85000, commute: 35 },
];
const states: Record<string, string[]> = {
  list: ['loading', 'empty', 'error', 'success'],
  edit: ['error', 'success'], login: ['error', 'success'],
  compare: ['loading', 'error', 'timeout', 'success'],
};

export function getDemo(query: { get: (name: string) => string | null }) {
  const llm = query.get('llm');
  const screen = llm ? 'compare' : query.get('screen');
  const state = llm ?? query.get('state');
  return screen && state && Object.hasOwn(states, screen) && states[screen].includes(state) ? { screen, state } : null;
}

export const heading = 'font-display text-display font-medium leading-tight text-heading wrap-anywhere';
export const grid = 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3';

export function Demo({ screen, state }: { screen: string; state: string }) {
  const [recover, setRecover] = useState(false);
  const [notice, setNotice] = useState('');
  const listState = recover ? 'success' : state;
  const listUrl = '/exam?screen=list&state=success';
  const back = () => { location.assign(listUrl); };

  return <div className="space-y-4">
    <p className="border-l-4 border-danger pl-2">Учебное состояние. <Link className="underline" href="/exam">Открыть рабочий сценарий</Link></p>
    {screen === 'list' && <>
      <h1 className={heading}>Варианты жилья</h1>
      {listState === 'loading' && <p role="status">Загружаем варианты…</p>}
      {listState === 'error' && <><p role="alert">Варианты временно недоступны.</p><Button onClick={() => setRecover(true)}>Повторить</Button></>}
      {listState === 'empty' && <><p>Пока нет вариантов жилья.</p><Button asChild><Link href="/exam?screen=edit&state=success">Добавить вариант</Link></Button></>}
      {listState === 'success' && <div className={grid}>{examples.map(option => <HousingCard key={option.id} option={option} />)}</div>}
    </>}
    {screen === 'edit' && <>
      <h1 className={heading}>Изменить вариант</h1>
      <HousingForm option={examples[0]} invalid={state === 'error'} back={back} submit={() => setNotice('Учебный вариант сохранён.')} onInvalid={setNotice} />
      <p id="housing-status" role="status">{notice || (state === 'error' ? 'Укажите аренду больше нуля.' : 'Учебный вариант сохранён.')}</p>
    </>}
    {screen === 'login' && <>
      <h1 className={heading}>Войдите в список жилья</h1>
      <LoginForm submit={() => setNotice('Для входа откройте рабочий сценарий.')} />
      <p role="status">{notice || (state === 'error' ? 'Проверьте почту и пароль.' : 'Вход выполнен в учебном режиме.')}</p>
    </>}
    {screen === 'compare' && <>
      <h1 className={heading}>Сравнение жилья</h1>
      <ul className="list-disc space-y-2 pl-6">{examples.map(option => <li key={option.id}>{option.title}. {housingSummary(option)}</li>)}</ul>
      <CompareForm question="Какой вариант дешевле?" back={back} submit={() => setNotice('Для вызова модели откройте рабочий сценарий.')} />
      <p role="status">{notice || ({
        loading: 'Сравниваем варианты…', error: 'Сервис модели недоступен. Сравните цены и время в списке выше.',
        timeout: 'Модель отвечает слишком долго. Вернитесь к списку и попробуйте ещё раз.',
        success: 'Митино. Вариант А дешевле на 7 000 ₽ в месяц.',
      } as Record<string, string>)[state]}</p>
    </>}
  </div>;
}
