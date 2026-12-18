'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { HousingCard, housingSummary, type HousingOption, type HousingValues } from './cards';
import { Demo, getDemo, grid, heading } from './demo';
import { CompareForm, HousingForm, LoginForm } from './forms';

type Role = 'family' | 'reviewer';
type Screen = 'login' | 'list' | 'edit' | 'compare';

class RequestError extends Error {
  constructor(message: string, readonly status: number) { super(message); }
}

async function api<T>(action: string, { method = 'GET', body, id, signal }: {
  method?: string; body?: unknown; id?: string; signal?: AbortSignal;
} = {}): Promise<T> {
  const query = new URLSearchParams({ action });
  if (id) query.set('id', id);
  const result = await fetch(`/api/housing?${query}`, {
    method, signal, cache: 'no-store',
    headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await result.json().catch(() => undefined);
  if (!result.ok || data === undefined) {
    throw new RequestError(data?.error ?? 'Сервис временно недоступен. Повторите позже.', result.status);
  }
  return data;
}

const fallbackMessage = 'Не удалось выполнить действие. Повторите позже.';

function LiveWorkspace() {
  const [role, setRole] = useState<Role>();
  const [screen, setScreen] = useState<Screen>('login');
  const [options, setOptions] = useState<HousingOption[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [editing, setEditing] = useState<HousingOption>();
  const [pending, setPending] = useState(true);
  const [listed, setListed] = useState(false);
  const [notice, setNotice] = useState('Проверяем вход…');
  const busy = useRef(false);

  function expire() {
    setRole(undefined);
    setSelected([]);
    setOptions([]);
    setScreen('login');
  }

  async function loadList(signal?: AbortSignal) {
    setScreen('list');
    setListed(false);
    setNotice('Загружаем варианты…');
    const result = await api<HousingOption[]>('options', { signal });
    if (signal?.aborted) return;
    setOptions(result);
    setSelected(ids => ids.filter(id => result.some(item => item.id === id)));
    setListed(true);
    setNotice('');
  }

  async function run(job: () => Promise<void>, login = false) {
    if (busy.current) return;
    busy.current = true;
    setPending(true);
    setNotice('');
    try { await job(); }
    catch (error) {
      if (!login && error instanceof RequestError && error.status === 401) expire();
      setNotice(error instanceof RequestError ? error.message : fallbackMessage);
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    void (async () => {
      try {
        const user = await api<{role: Role}>('me', { signal: controller.signal });
        if (controller.signal.aborted) return;
        setRole(user.role);
        await loadList(controller.signal);
      } catch (error) {
        if (controller.signal.aborted) return;
        const unauthorized = error instanceof RequestError && error.status === 401;
        if (unauthorized) expire();
        setNotice(unauthorized ? '' : error instanceof RequestError ? error.message : fallbackMessage);
      } finally {
        if (!controller.signal.aborted) setPending(false);
      }
    })();
    return () => controller.abort();
  }, []);

  function showEdit(option?: HousingOption) {
    setEditing(option);
    setNotice('');
    setScreen('edit');
  }

  function select(id: string, checked: boolean) {
    if (checked && selected.length === 3) { setNotice('Для сравнения выберите до трёх вариантов.'); return; }
    setSelected(ids => checked ? [...ids, id] : ids.filter(value => value !== id));
    setNotice('');
  }

  const compared = options.filter(option => selected.includes(option.id));
  return <>
    {role && <div className="flex justify-end"><Button variant="ghost" disabled={pending} onClick={() => void run(async () => {
      await api('logout', { method: 'POST' });
      expire();
    })}>Выйти</Button></div>}
    <div className="space-y-4">
      {screen === 'login' && <>
        <h1 className={heading}>Войдите в список жилья</h1>
        <LoginForm pending={pending} submit={form => void run(async () => {
          await api('login', { method: 'POST', body: Object.fromEntries(form) });
          const user = await api<{ role: Role }>('me');
          setRole(user.role);
          await loadList();
        }, true)} />
      </>}
      {screen === 'list' && <>
        <h1 className={heading}>Варианты жилья</h1>
        <p>{role === 'reviewer' ? 'Проверяющий · просмотр вариантов' : 'Здесь хранятся варианты вашей семьи.'}</p>
        {role === 'family' && <div className="flex flex-wrap gap-2">
          <Button disabled={pending} onClick={() => showEdit()}>Добавить вариант</Button>
          <Button variant="outline" disabled={pending || !listed} onClick={() => {
            if (selected.length < 2) { setNotice('Выберите хотя бы два варианта.'); return; }
            setNotice('');
            setScreen('compare');
          }}>Сравнить выбранные</Button>
        </div>}
        {!listed && !pending && <Button variant="outline" onClick={() => void run(() => loadList())}>Повторить</Button>}
        {listed && !options.length && <p>Пока нет вариантов жилья.</p>}
        {listed && !!options.length && <div className={grid}>{options.map(option => <HousingCard key={option.id} option={option}
          selected={selected.includes(option.id)}
          onSelect={role === 'family' && !pending ? checked => select(option.id, checked) : undefined}
          onEdit={role === 'family' && !pending ? () => showEdit(option) : undefined}
          onDelete={role === 'family' && !pending ? () => {
            if (confirm(`Удалить «${option.title}»?`)) void run(async () => {
              await api('options', { id: option.id, method: 'DELETE' });
              await loadList();
              setNotice('Вариант удалён.');
            });
          } : undefined}
        />)}</div>}
      </>}
      {screen === 'edit' && <>
        <h1 className={heading}>{editing ? 'Изменить вариант' : 'Новый вариант'}</h1>
        <HousingForm key={editing?.id ?? 'new'} option={editing} pending={pending} onInvalid={setNotice}
          back={() => void run(() => loadList())} submit={(values: HousingValues) => void run(async () => {
            await api('options', { method: editing ? 'PATCH' : 'POST', id: editing?.id, body: values });
            await loadList();
            setNotice('Вариант сохранён.');
          })} />
      </>}
      {screen === 'compare' && <>
        <h1 className={heading}>Сравнение жилья</h1>
        <ul className="list-disc space-y-2 pl-6">{compared.map(option => <li key={option.id}>{option.title}. {housingSummary(option)}</li>)}</ul>
        <CompareForm pending={pending} back={() => void run(() => loadList())} submit={question => void run(async () => {
          setNotice('Сравниваем варианты…');
          const result = await api<{ id: string | null; reason: string }>('compare', { method: 'POST', body: { ids: selected, question } });
          const option = compared.find(item => item.id === result.id);
          setNotice(option ? `${option.title}. ${result.reason}` : result.reason);
        })} />
      </>}
      <p id="housing-status" role="status" className="max-w-2xl wrap-anywhere">{notice}</p>
    </div>
  </>;
}

export function HousingWorkspace() {
  const query = useSearchParams();
  const demo = getDemo(query);
  return <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-8">
    <header className="border-b border-muted pb-4"><Link className="text-primary underline" href="/prototype/index.html">Переезд с семьёй · все этапы</Link></header>
    {demo ? <Demo key={`${demo.screen}-${demo.state}`} {...demo} /> : <LiveWorkspace />}
  </main>;
}
