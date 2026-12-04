import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { ContentItem, PlayerState } from '@shared/types';
import { TYPE_LABELS, isDone, percent } from './lib';
import { useActive, useApp } from './state';

export function Bar({ value }: { value: number }) {
  return (
    <div className="bar">
      <span style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  );
}

export function DualBars({
  label,
  lav,
  ali,
  total
}: {
  label: string;
  lav: number;
  ali: number;
  total: number;
}) {
  return (
    <div className="dual">
      <div className="row">
        <b>{label}</b>
        <span>
          {lav}/{total} · {ali}/{total}
        </span>
      </div>
      <div className="bar">
        <span className="lav" style={{ width: `${percent(lav, total)}%` }} />
      </div>
      <div className="bar">
        <span className="ali" style={{ width: `${percent(ali, total)}%` }} />
      </div>
    </div>
  );
}

export function ProgressCheckbox({ id }: { id: string }) {
  const { toggleProgress, toast } = useApp();
  const active = useActive();
  const done = isDone(active, id);
  const [busy, setBusy] = useState(false);

  return (
    <button
      className={`check ${done ? 'on' : ''}`}
      disabled={busy || !active}
      title={done ? 'Снять отметку' : 'Отметить'}
      onClick={async (event) => {
        event.preventDefault();
        event.stopPropagation();
        setBusy(true);
        try {
          await toggleProgress(id, !done);
        } catch (error) {
          toast(error instanceof Error ? error.message : 'Не сохранилось', 'err');
        } finally {
          setBusy(false);
        }
      }}
    />
  );
}

export function FavoriteButton({ id }: { id: string }) {
  const { toggleFavorite, toast } = useApp();
  const active = useActive();
  const on = Boolean(active?.favorites.includes(id));
  return (
    <button
      className="chip"
      onClick={async (event) => {
        event.preventDefault();
        event.stopPropagation();
        try {
          await toggleFavorite(id, !on);
        } catch (error) {
          toast(error instanceof Error ? error.message : 'Ошибка избранного', 'err');
        }
      }}
    >
      {on ? '★ В избранном' : '☆ В избранное'}
    </button>
  );
}

export function ItemRow({ item, blur }: { item: ContentItem; blur?: boolean }) {
  return (
    <Link to={`/item/${item.id}`} className={`item ${blur ? 'spoiler' : ''}`}>
      <div className={`thumb ${item.type !== 'card' ? 'wide' : ''}`}>
        {item.collectionNumber ?? item.nameEn.slice(0, 2)}
      </div>
      <div>
        <div>{item.nameRu}</div>
        <div className="meta">
          {item.nameEn} · {TYPE_LABELS[item.type] || item.category}
          {item.region ? ` · ${item.region}` : ''}
          {item.missable ? ' · пропускаемое' : ''}
        </div>
      </div>
      <ProgressCheckbox id={item.id} />
    </Link>
  );
}

export function Notes({ id }: { id: string }) {
  const active = useActive();
  const { saveNote, toast } = useApp();
  const [text, setText] = useState(active?.notes[id] || '');
  return (
    <div>
      <h3>Личная заметка</h3>
      <textarea className="notes" value={text} onChange={(e) => setText(e.target.value)} />
      <button
        className="btn"
        style={{ marginTop: 8 }}
        onClick={async () => {
          try {
            await saveNote(id, text);
            toast('Заметка сохранена');
          } catch (error) {
            toast(error instanceof Error ? error.message : 'Ошибка', 'err');
          }
        }}
      >
        Сохранить заметку
      </button>
    </div>
  );
}

export function CompareDots({
  item,
  a,
  b
}: {
  item: ContentItem;
  a: PlayerState | null;
  b: PlayerState | null;
}) {
  return (
    <div className="meta">
      Lavliet: <span className={isDone(a, item.id) ? 'ok' : 'no'}>{isDone(a, item.id) ? 'есть' : 'нет'}</span>
      {' · '}
      AliskaGrace: <span className={isDone(b, item.id) ? 'ok' : 'no'}>{isDone(b, item.id) ? 'есть' : 'нет'}</span>
    </div>
  );
}

export function Toasts() {
  const { toasts } = useApp();
  return (
    <div className="toast-wrap">
      {toasts.map((toast) => (
        <div className={`toast ${toast.kind}`} key={toast.id}>
          {toast.text}
        </div>
      ))}
    </div>
  );
}

export function countDone(items: ContentItem[], state: PlayerState | null | undefined): number {
  return items.filter((item) => isDone(state, item.id)).length;
}
