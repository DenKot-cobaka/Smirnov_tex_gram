import type { FormEvent, ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import type { HousingValues } from './cards';

const inputStyle = 'mt-1 block w-full rounded-control border border-line bg-surface px-3 py-2';

function Field({ name, label, children }: { name: string; label: string; children: ReactNode }) {
  return <label className="block" htmlFor={name}>{label}{children}</label>;
}

export function LoginForm({ submit, pending }: { submit: (data: FormData) => void; pending?: boolean }) {
  return <form className="grid max-w-xl gap-4" onSubmit={event => {
    event.preventDefault();
    submit(new FormData(event.currentTarget));
  }}>
    <Field name="email" label="Эл. почта">
      <input id="email" className={inputStyle} type="email" name="email" required maxLength={254} autoComplete="username" />
    </Field>
    <Field name="password" label="Пароль">
      <input id="password" className={inputStyle} type="password" name="password" required maxLength={128} autoComplete="current-password" />
    </Field>
    <Button disabled={pending}>{pending ? 'Входим…' : 'Войти'}</Button>
  </form>;
}

export function HousingForm({ option, submit, back, pending, invalid, onInvalid }: {
  option?: HousingValues;
  submit: (values: HousingValues) => void;
  back: () => void;
  pending?: boolean;
  invalid?: boolean;
  onInvalid?: (message: string) => void;
}) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    submit({
      title: String(values.get('title')), district: String(values.get('district')),
      rent: Number(values.get('rent')), commute: Number(values.get('commute')),
    });
  }
  return <form className="grid max-w-xl gap-4" onSubmit={handleSubmit} onInvalid={event => {
    if (event.target instanceof HTMLInputElement) onInvalid?.(`Проверьте поле «${event.target.labels?.[0]?.textContent?.trim() ?? 'Ввод'}».`);
  }}>
    <Field name="title" label="Название"><input id="title" className={inputStyle} name="title" required maxLength={80} defaultValue={option?.title} /></Field>
    <Field name="district" label="Район"><input id="district" className={inputStyle} name="district" required maxLength={60} defaultValue={option?.district} /></Field>
    <Field name="rent" label="Аренда, ₽/мес."><input id="rent" className={inputStyle} name="rent" type="number" required min={1} max={10000000} defaultValue={invalid ? -1 : option?.rent} aria-invalid={invalid || undefined} aria-describedby={invalid ? 'housing-status' : undefined} /></Field>
    <Field name="commute" label="Время до работы, мин."><input id="commute" className={inputStyle} name="commute" type="number" required min={0} max={300} defaultValue={option?.commute} /></Field>
    <div className="flex flex-wrap gap-2">
      <Button disabled={pending}>{pending ? 'Сохраняем…' : 'Сохранить'}</Button>
      <Button variant="outline" type="button" disabled={pending} onClick={back}>Назад</Button>
    </div>
  </form>;
}

export function CompareForm({ submit, back, question, pending }: {
  submit: (question: string) => void; back: () => void; question?: string; pending?: boolean;
}) {
  return <form className="grid max-w-xl gap-4" onSubmit={event => {
    event.preventDefault();
    submit(String(new FormData(event.currentTarget).get('question')));
  }}>
    <Field name="question" label="Что для вас важнее?">
      <textarea id="question" className={inputStyle} name="question" required maxLength={500} rows={3}
        defaultValue={question} placeholder="Например, аренда до 90 000 ₽ и короткая дорога до работы" />
    </Field>
    <div className="flex flex-wrap gap-2">
      <Button disabled={pending}>Спросить помощника</Button>
      <Button variant="outline" type="button" disabled={pending} onClick={back}>Назад</Button>
    </div>
  </form>;
}
