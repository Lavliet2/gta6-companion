import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import type { ContentItem, PlayerState, SourceRef } from '@shared/types';
import {
  TYPE_LABELS,
  faceArt,
  isDone,
  locationKind,
  locationKindLabel,
  percent,
  photoGuides,
  sourceIsRussian,
  sourceTitle,
  usesCollectibleFace
} from './lib';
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
      type="button"
      className={`check ${done ? 'on' : ''} ${busy ? 'busy' : ''}`}
      disabled={busy || !active}
      aria-pressed={done}
      aria-label={done ? 'Снять отметку' : 'Отметить'}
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
    >
      <span className="check-box" aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="none">
          <path d="M3.6 8.2 6.7 11.3 12.5 4.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </button>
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

export function CollectibleFace({ item, size }: { item: ContentItem; size: 'row' | 'tile' | 'hero' }) {
  const art = faceArt(item);
  const initials = (
    item.collectionNumber != null
      ? String(item.collectionNumber)
      : item.nameEn
          .replace(/[^A-Za-zА-Яа-я0-9 ]+/g, ' ')
          .trim()
          .split(/\s+/)
          .filter(Boolean)
          .slice(0, 2)
          .map((word) => word[0])
          .join('')
          .toUpperCase() || art.brand.replace(/[^A-Za-zА-Яа-я0-9]/g, '').slice(0, 2).toUpperCase()
  );
  return (
    <div
      className={`face face-${art.kind} face-${size}`}
      style={{ '--face-from': art.from, '--face-to': art.to, '--face-ink': art.ink } as CSSProperties}
    >
      <div className="face-shine" aria-hidden />
      <div className="face-brand">{art.brand}</div>
      {item.collectionNumber != null && <div className="face-num">#{item.collectionNumber}</div>}
      {item.color && <div className="face-chip">{item.color}</div>}
      <div className="face-art" aria-hidden>
        <span>{initials}</span>
      </div>
      <div className="face-name">{item.nameEn}</div>
    </div>
  );
}

export function FaceTile({ item }: { item: ContentItem }) {
  return (
    <div className={`face-wrap ${item.type === 'weapon' ? 'face-wrap-weapon' : ''}`}>
      <CollectibleFace item={item} size="tile" />
      <ProgressCheckbox id={item.id} />
    </div>
  );
}

export function LocationScene({ item }: { item: ContentItem }) {
  const kind = locationKind(item);
  return (
    <div className={`place place-${kind}`}>
      <div className="place-sky" aria-hidden />
      <div className="place-ground" aria-hidden />
      <div className="place-prop" aria-hidden />
      <div className="place-pin" aria-hidden />
      <div className="place-copy">
        <b>{locationKindLabel(kind)}</b>
        <p>{item.location || 'Точка описана в маршруте. Это схема, не скриншот игры.'}</p>
      </div>
    </div>
  );
}

export function ItemRow({ item, blur }: { item: ContentItem; blur?: boolean }) {
  const { players } = useApp();
  return (
    <Link to={`/item/${item.id}`} className={`item ${blur ? 'spoiler' : ''}`}>
      {usesCollectibleFace(item) ? (
        <CollectibleFace item={item} size="row" />
      ) : (
        <div className={`thumb ${item.type !== 'card' ? 'wide' : ''}`}>
          {item.collectionNumber ?? item.nameEn.slice(0, 2)}
        </div>
      )}
      <div className="item-copy">
        <div className="item-title">{item.nameRu}</div>
        <div className="meta">
          {item.nameEn} · {TYPE_LABELS[item.type] || item.category}
          {item.region ? ` · ${item.region}` : ''}
          {item.missable ? ' · пропускаемое' : ''}
          {item.huntPriority === 'must' ? ' · обязательно' : ''}
        </div>
        {item.summaryRu && (item.type === 'place' || item.type === 'activity' || item.type === 'weapon') && (
          <div className="item-summary">{item.summaryRu}</div>
        )}
        <CompareDots item={item} a={players.lavliet} b={players.aliskagrace} />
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
    <div className="compare-pills">
      <span className={isDone(a, item.id) ? 'ok' : 'no'}>L {isDone(a, item.id) ? '✓' : '—'}</span>
      <span className={isDone(b, item.id) ? 'ok' : 'no'}>A {isDone(b, item.id) ? '✓' : '—'}</span>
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

export function PhotoGuideLinks({ item }: { item: ContentItem }) {
  const guides = photoGuides(item);
  if (!guides.length) return null;
  return (
    <div className="photo-guides">
      <h3>Фото локации в гайдах</h3>
      <p className="meta">Скриншоты игры здесь не храним — открываются страницы, где место уже снято.</p>
      <SourceLinks sources={guides} />
    </div>
  );
}

export function SourceLinks({ sources }: { sources: SourceRef[] }) {
  if (!sources.length) return <p className="meta">Отдельных ссылок пока нет.</p>;
  const ordered = [...sources].sort((a, b) => Number(sourceIsRussian(b)) - Number(sourceIsRussian(a)));
  return (
    <div className="source-list">
      {ordered.map((source) => (
        <a key={source.url} className="source-link" href={source.url} target="_blank" rel="noreferrer">
          <span className={`lang-pill ${sourceIsRussian(source) ? 'ru' : 'en'}`}>{sourceIsRussian(source) ? 'RU' : 'EN'}</span>
          <span className="source-link-copy">
            <b>{sourceTitle(source)}</b>
            <span className="meta">проверено {source.checkedAt}</span>
          </span>
        </a>
      ))}
    </div>
  );
}
