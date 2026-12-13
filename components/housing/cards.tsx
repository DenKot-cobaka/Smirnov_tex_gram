import { Button } from '@/components/ui/button';

export type HousingValues = {
  title: string;
  district: string;
  rent: number;
  commute: number;
};

export type HousingOption = HousingValues & { id: string };

const currency = new Intl.NumberFormat('ru-RU');

export function housingSummary(option: HousingValues) {
  return `${option.district} · ${currency.format(option.rent)} ₽/мес. · ${option.commute} мин до работы`;
}

export function HousingCard({ option, selected, onSelect, onEdit, onDelete }: {
  option: HousingOption;
  selected?: boolean;
  onSelect?: (selected: boolean) => void;
  onEdit?: () => void;
  onDelete?: () => void;
}) {
  return <article className="min-w-0 space-y-3 rounded-card bg-muted p-4 wrap-anywhere shadow-card">
    <h2 className="text-title font-semibold">{option.title}</h2>
    <p>{housingSummary(option)}</p>
    {onSelect && <label className="flex min-h-11 items-center gap-2">
      <input type="checkbox" checked={selected} onChange={event => onSelect(event.target.checked)} />
      Добавить в сравнение
    </label>}
    {(onEdit || onDelete) && <div className="flex flex-wrap gap-2">
      {onEdit && <Button variant="outline" type="button" onClick={onEdit}>Изменить</Button>}
      {onDelete && <Button variant="outline" type="button" onClick={onDelete}>Удалить</Button>}
    </div>}
  </article>;
}
