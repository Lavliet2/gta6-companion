import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { NavLink } from 'react-router-dom';
import type { ContentItem } from '@shared/types';
import {
  HUNT_PRIORITY_LABELS,
  itemArea,
  isDone,
  matchesChapter,
  searchHaystack,
  visibleChapter,
  type ChapterFilter
} from './lib';
import { useActive } from './state';
import { useUiPref } from './prefs';
import { FaceTile, HideFoundSwitch } from './ui';

function useNarrow(query = '(max-width: 640px)') {
  const [narrow, setNarrow] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setNarrow(media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [query]);
  return narrow;
}

export function useListFilters(source: ContentItem[], defaults?: { chapter?: ChapterFilter }) {
  const active = useActive();
  const currentChapter = active?.player.currentChapter ?? 1;
  const [hideFound] = useUiPref('hideFound');
  const [q, setQ] = useState('');
  const [chapter, setChapter] = useState<ChapterFilter>(defaults?.chapter ?? 'now');
  const [region, setRegion] = useState('all');
  const [area, setArea] = useState('all');

  const regions = useMemo(
    () => [...new Set(source.map((item) => item.region).filter(Boolean))].sort() as string[],
    [source]
  );
  const areas = useMemo(() => {
    const scoped = source.filter((item) => region === 'all' || item.region === region);
    return [...new Set(scoped.map(itemArea).filter(Boolean))].sort() as string[];
  }, [source, region]);

  useEffect(() => {
    if (area !== 'all' && !areas.includes(area)) setArea('all');
  }, [area, areas]);

  const filtered = useMemo(() => {
    if (!active) return [];
    const query = q.trim().toLowerCase();
    return source.filter((item) => {
      if (!visibleChapter(item, currentChapter, active.player.settings.spoilerMode)) return false;
      if (query && !searchHaystack(item).includes(query)) return false;
      if (!matchesChapter(item, chapter, currentChapter)) return false;
      if (region !== 'all' && item.region !== region) return false;
      if (area !== 'all' && itemArea(item) !== area) return false;
      if (hideFound && isDone(active, item.id)) return false;
      return true;
    });
  }, [active, area, chapter, currentChapter, hideFound, q, region, source]);

  const narrowed = Boolean(q.trim() || region !== 'all' || area !== 'all' || chapter === '1' || chapter === '2' || chapter === '3' || chapter === '4' || chapter === '5');

  const chapterDefault = defaults?.chapter ?? 'now';
  const resetFilters = () => {
    setChapter(chapterDefault);
    setRegion('all');
    setArea('all');
  };

  const barProps = {
    q,
    setQ,
    chapter,
    setChapter,
    region,
    setRegion,
    area,
    setArea,
    regions,
    areas,
    currentChapter,
    chapterDefault,
    hideFound,
    resetFilters
  };

  return { filtered, currentChapter, narrowed, barProps };
}

type FilterBarProps = {
  q: string;
  setQ: (value: string) => void;
  chapter: ChapterFilter;
  setChapter: (value: ChapterFilter) => void;
  region: string;
  setRegion: (value: string) => void;
  area: string;
  setArea: (value: string) => void;
  regions: string[];
  areas: string[];
  currentChapter: number;
  chapterDefault: ChapterFilter;
  hideFound: boolean;
  resetFilters: () => void;
  search?: boolean;
  children?: ReactNode;
};

function chapterLabel(chapter: ChapterFilter, currentChapter: number) {
  if (chapter === 'now') return `Сейчас · гл. ${currentChapter}`;
  if (chapter === 'all') return 'Любая глава';
  return `Глава ${chapter}`;
}

function FilterControls({
  labels,
  chapter,
  setChapter,
  region,
  setRegion,
  area,
  setArea,
  regions,
  areas,
  currentChapter,
  children
}: Pick<
  FilterBarProps,
  | 'chapter'
  | 'setChapter'
  | 'region'
  | 'setRegion'
  | 'area'
  | 'setArea'
  | 'regions'
  | 'areas'
  | 'currentChapter'
  | 'children'
> & { labels: boolean }) {
  return (
    <>
      <label className="filter-field">
        {labels && <span>Глава</span>}
        <select aria-label="Глава" value={chapter} onChange={(event) => setChapter(event.target.value as ChapterFilter)}>
          <option value="now">Доступно сейчас (гл. {currentChapter})</option>
          <option value="all">Любая глава</option>
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={String(n)}>
              Только глава {n}
            </option>
          ))}
        </select>
      </label>
      <label className="filter-field">
        {labels && <span>Регион</span>}
        <select
          aria-label="Регион"
          value={region}
          onChange={(event) => {
            setRegion(event.target.value);
            setArea('all');
          }}
        >
          <option value="all">Все регионы</option>
          {regions.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <label className="filter-field">
        {labels && <span>Место</span>}
        <select aria-label="Место" value={area} onChange={(event) => setArea(event.target.value)} disabled={areas.length === 0}>
          <option value="all">Все места</option>
          {areas.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </label>
      {children}
    </>
  );
}

export function FilterBar({
  q,
  setQ,
  chapter,
  setChapter,
  region,
  setRegion,
  area,
  setArea,
  regions,
  areas,
  currentChapter,
  chapterDefault,
  hideFound,
  resetFilters,
  search = true,
  children
}: FilterBarProps) {
  const phone = useNarrow();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const activeCount =
    (chapter !== chapterDefault ? 1 : 0) + (region !== 'all' ? 1 : 0) + (area !== 'all' ? 1 : 0);
  const summary = [
    chapterLabel(chapter, currentChapter),
    region !== 'all' ? region : '',
    area !== 'all' ? area : '',
    hideFound ? 'найденные скрыты' : 'найденные видны'
  ]
    .filter(Boolean)
    .join(' · ');

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.focus();
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!phone) setOpen(false);
  }, [phone]);

  const controls = (
    <FilterControls
      labels={phone}
      chapter={chapter}
      setChapter={setChapter}
      region={region}
      setRegion={setRegion}
      area={area}
      setArea={setArea}
      regions={regions}
      areas={areas}
      currentChapter={currentChapter}
    >
      {children}
    </FilterControls>
  );

  return (
    <>
      <div className="filters">
        {search && (
          <input
            className="filters-search"
            placeholder="Поиск в списке…"
            value={q}
            onChange={(event) => setQ(event.target.value)}
          />
        )}
        {phone ? (
          <>
            <button
              type="button"
              className={`chip filters-open ${activeCount ? 'on' : ''}`}
              aria-expanded={open}
              aria-haspopup="dialog"
              onClick={() => setOpen(true)}
            >
              Фильтры{activeCount ? ` · ${activeCount}` : ''}
            </button>
            <HideFoundSwitch />
            <p className="filters-summary">{summary}</p>
          </>
        ) : (
          <>
            {controls}
            <HideFoundSwitch />
          </>
        )}
      </div>
      {phone &&
        open &&
        createPortal(
          <div className="filter-sheet" role="dialog" aria-modal="true" aria-label="Фильтры">
            <button type="button" className="filter-sheet-scrim" aria-label="Закрыть фильтры" onClick={() => setOpen(false)} />
            <div className="filter-sheet-panel" ref={panelRef} tabIndex={-1}>
              <header className="filter-sheet-bar">
                <h2>Фильтры</h2>
                <button type="button" className="chip" onClick={resetFilters} disabled={activeCount === 0}>
                  Сбросить
                </button>
                <button type="button" className="chip on" onClick={() => setOpen(false)}>
                  Готово
                </button>
              </header>
              <div className="filter-sheet-body">
                {controls}
                <HideFoundSwitch />
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}

export function FaceLinkGrid({ items }: { items: ContentItem[] }) {
  return (
    <div className="face-grid" style={{ marginTop: 16 }}>
      {items.map((item) => (
        <NavLink key={item.id} to={`/item/${item.id}`} className="face-link">
          <FaceTile item={item} />
          <div className="face-link-meta">
            <b title={item.nameEn}>{item.nameRu}</b>
            <span className="meta">
              {[itemArea(item), item.region, item.huntPriority ? HUNT_PRIORITY_LABELS[item.huntPriority] : '']
                .filter(Boolean)
                .join(' · ') || item.nameEn}
            </span>
          </div>
        </NavLink>
      ))}
    </div>
  );
}
