import { useEffect, useMemo, useRef, useState } from 'react';
import { Map, Search } from 'lucide-react';
import { NavLink, Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import type { ContentItem, ContentType, HuntGroup, HuntPriority, PlayerId } from '@shared/types';
import { layerForContent } from '@shared/poi-items';
import {
  extraMarkId,
  HUNT_GROUP_LABELS,
  HUNT_PRIORITY_LABELS,
  HUNT_TAG_LABELS,
  isHuntItem,
  isMapHydrated,
  NAV,
  TYPE_LABELS,
  chapterByNumber,
  collectionProgress,
  isDone,
  percent,
  searchHaystack,
  usesCollectibleFace,
  visibleChapter
} from './lib';
import { useActive, useApp } from './state';
import { Bar, CollectibleFace, CompareDots, DualBars, FaceTile, FavoriteButton, ItemRow, Notes, PhotoGuideLinks, ProgressCheckbox, SourceLinks, Toasts, countDone } from './ui';
import { LeonidaMap } from './map/LeonidaMap';
import { MapDialogProvider, useMapDialog } from './map/MapDialog';
import { PoiMedia } from './map/PoiMedia';
import { api } from './api';

function ProfileGate() {
  const { setActiveId, players } = useApp();
  return (
    <div className="profile-gate">
      <div>
        <div className="brand" style={{ textAlign: 'center', marginBottom: 24 }}>
          <small>неофициальный домашний справочник</small>
          <b>GTA VI Companion</b>
        </div>
        <div className="profiles">
          {(['lavliet', 'aliskagrace'] as PlayerId[]).map((id) => (
            <button key={id} className="card profile" onClick={() => setActiveId(id)}>
              <img className="avatar" src={players[id]?.player.avatar || `/images/avatars/${id}.svg`} alt="" />
              <h2>{id === 'lavliet' ? 'Lavliet' : 'AliskaGrace'}</h2>
              <p className="meta">глава {players[id]?.player.currentChapter ?? 1}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Layout({ children }: { children: React.ReactNode }) {
  const { activeId, setActiveId } = useApp();
  const { openMap } = useMapDialog();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const active = useActive();
  const mainBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    mainBodyRef.current?.scrollTo(0, 0);
  }, [location.pathname, location.search]);

  return (
    <div className="app">
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand">
          <small>Leonida field notes</small>
          <b>VI Companion</b>
        </div>
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={(event) => {
              if (item.to === '/map') {
                event.preventDefault();
                openMap();
              }
              setOpen(false);
            }}
          >
            {item.label}
          </NavLink>
        ))}
      </aside>
      {open && <button type="button" className="scrim" aria-label="Закрыть меню" onClick={() => setOpen(false)} />}
      <div className="main">
        <header className="topbar">
          <div className="topbar-tools">
            <button type="button" className="icon-btn menu-btn" onClick={() => setOpen((v) => !v)}>
              Меню
            </button>
            <select
              className="switcher"
              value={activeId || ''}
              onChange={(event) => setActiveId(event.target.value as PlayerId)}
            >
              <option value="lavliet">Lavliet</option>
              <option value="aliskagrace">AliskaGrace</option>
            </select>
            <span className="chip chapter-chip">Гл. {active?.player.currentChapter ?? 1}</span>
            <button type="button" className="icon-btn map-btn" onClick={() => openMap()} aria-label="Карта">
              <Map size={18} aria-hidden />
              <span>Карта</span>
            </button>
          </div>
          <form
            className="search-form"
            role="search"
            onSubmit={(event) => {
              event.preventDefault();
              const q = String(new FormData(event.currentTarget).get('q') || '').trim();
              navigate(`/search?q=${encodeURIComponent(q)}`);
            }}
          >
            <label className="search-field">
              <Search className="search-icon" size={18} aria-hidden />
              <input
                className="search"
                name="q"
                type="search"
                enterKeyHint="search"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                placeholder="Поиск по названиям, регионам, персонажам…"
                defaultValue={location.pathname === '/search' ? new URLSearchParams(location.search).get('q') || '' : ''}
                key={location.pathname === '/search' ? location.search : 'search'}
              />
            </label>
            <button type="submit" className="btn primary search-go">
              Найти
            </button>
          </form>
        </header>
        <div className="main-body" ref={mainBodyRef}>
          {children}
        </div>
      </div>
      <Toasts />
    </div>
  );
}

function Dashboard() {
  const { content, players } = useApp();
  const active = useActive();
  if (!content || !active) return null;
  const items = content.items;
  const chapter = chapterByNumber(content, active.player.currentChapter);
  const story = items.filter((i) => i.type === 'story-mission');
  const side = items.filter((i) => i.type === 'side-mission' || i.type === 'stranger');
  const cards = items.filter((i) => i.type === 'card');
  const books = items.filter((i) => i.type === 'book' || i.type === 'book-swap');
  const trophies = items.filter((i) => i.type === 'achievement');
  const missableNow = items.filter(
    (i) => i.beforeNextChapter?.chapter === active.player.currentChapter && (i.beforeNextChapter.group === 'must' || i.beforeNextChapter.group === 'missable') && !isDone(active, i.id)
  );
  const recent = Object.values(active.progress)
    .filter((p) => p.completed)
    .sort((a, b) => (b.completedAt || '').localeCompare(a.completedAt || ''))
    .slice(0, 6)
    .map((p) => items.find((i) => i.id === p.contentId))
    .filter(Boolean) as ContentItem[];

  return (
    <div className="page">
      <div className="card hero" style={{ marginBottom: 16 }}>
        <small className="meta">Активный профиль</small>
        <h1>{active.player.name}</h1>
        <p className="lede">
          Глава {active.player.currentChapter}: {chapter?.nameRu} / {chapter?.nameEn}. Это процент контента в приложении, не официальные 100% игры.
        </p>
        <Bar value={percent(countDone(items, active), items.length)} />
        <p className="meta" style={{ marginTop: 8 }}>
          {countDone(items, active)} из {items.length} записей справочника
        </p>
      </div>
      <div className="grid stats">
        <Stat title="Сюжет" done={countDone(story, active)} total={story.length} />
        <Stat title="Дополнительно" done={countDone(side, active)} total={side.length} />
        <Stat title="Карточки" done={countDone(cards, active)} total={cards.length} />
        <Stat title="Книги" done={countDone(books, active)} total={books.length} />
        <Stat title="Трофеи" done={countDone(trophies, active)} total={trophies.length} />
      </div>
      <div className="grid two" style={{ marginTop: 16 }}>
        <details className="card accordion">
          <summary>
            <span>
              <h2>Сравнение коллекций</h2>
              <span className="meta accordion-hint">карточки и книги</span>
            </span>
            <span className="chevron" aria-hidden="true" />
          </summary>
          <div className="accordion-body">
            {content.collections
              .filter((c) => c.type === 'cards' || c.type === 'books')
              .map((col) => {
                const lav = collectionProgress(items, col.id, players.lavliet);
                const ali = collectionProgress(items, col.id, players.aliskagrace);
                const total = Math.max(col.itemCount, lav.total, ali.total);
                return (
                  <div key={col.id} style={{ marginBottom: 12 }}>
                    <DualBars label={col.nameEn} lav={lav.done} ali={ali.done} total={total} />
                  </div>
                );
              })}
          </div>
        </details>
        <div className="card warn">
          <h2>Перед следующей главой</h2>
          <p className="lede">Не смешан с официальным процентом. Закройте это, пока глава {active.player.currentChapter} ещё открыта.</p>
          {missableNow.length === 0 && <p className="meta">Критических дыр в справочнике для этой главы не осталось.</p>}
          {missableNow.map((item) => (
            <ItemRow key={item.id} item={item} />
          ))}
        </div>
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <h2>Русские гайды</h2>
        <p className="lede">Прохождения StopGame, испытания Игромании, 100% GTA LS. Английские оригиналы тоже на месте.</p>
        <SourceLinks
          sources={content.sourceGuides
            .filter((guide) => guide.lang === 'ru')
            .slice(0, 6)
            .map((guide) => ({ name: guide.nameRu, url: guide.url, checkedAt: guide.checkedAt }))}
        />
        <NavLink to="/sources">Все источники</NavLink>
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <h2>Последние отметки</h2>
        {recent.length === 0 && <p className="meta">Пока пусто — отметьте первое задание.</p>}
        {recent.map((item) => (
          <ItemRow key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

function Stat({ title, done, total }: { title: string; done: number; total: number }) {
  return (
    <div className="card">
      <div className="meta">{title}</div>
      <h2>
        {done}/{total}
      </h2>
      <Bar value={percent(done, total)} />
    </div>
  );
}

function Catalog({ types, title, lede }: { types: ContentType[]; title: string; lede: string }) {
  const { content } = useApp();
  const active = useActive();
  const [q, setQ] = useState('');
  const [chapter, setChapter] = useState('all');
  const [region, setRegion] = useState('all');
  const [status, setStatus] = useState('all');
  const [collection, setCollection] = useState('all');
  const [character, setCharacter] = useState('all');
  const [missable, setMissable] = useState('all');
  const [now, setNow] = useState(false);

  const items = useMemo(() => {
    if (!content || !active) return [];
    return content.items.filter((item) => {
      if (!types.includes(item.type)) return false;
      if (!visibleChapter(item, active.player.currentChapter, active.player.settings.spoilerMode)) return false;
      if (q && !searchHaystack(item).includes(q.toLowerCase())) return false;
      if (chapter !== 'all' && String(item.chapterAvailable || item.spoilerChapter || '') !== chapter) return false;
      if (region !== 'all' && item.region !== region) return false;
      if (collection !== 'all' && item.collectionId !== collection) return false;
      if (character !== 'all' && item.characterRequired !== character) return false;
      if (missable === 'yes' && !item.missable) return false;
      if (status === 'done' && !isDone(active, item.id)) return false;
      if (status === 'todo' && isDone(active, item.id)) return false;
      if (now && ((item.chapterAvailable || 1) > active.player.currentChapter || isDone(active, item.id))) return false;
      return true;
    });
  }, [content, active, types, q, chapter, region, status, collection, character, missable, now]);

  if (!content || !active) return null;
  const regions = [...new Set(content.items.map((i) => i.region).filter(Boolean))] as string[];
  const guides = content.sourceGuides.filter((guide) => guide.topics.some((topic) => types.includes(topic as ContentType)));

  return (
    <div className="page">
      <h1>{title}</h1>
      <p className="lede">{lede}</p>
      {guides.length > 0 && (
        <div className="source-list catalog-sources">
          {guides.slice(0, 4).map((guide) => (
            <a key={guide.id} className="source-link" href={guide.url} target="_blank" rel="noreferrer">
              <span className={`lang-pill ${guide.lang === 'ru' ? 'ru' : 'en'}`}>{guide.lang === 'ru' ? 'RU' : 'EN'}</span>
              <span className="source-link-copy">
                <b>{guide.nameRu}</b>
              </span>
            </a>
          ))}
        </div>
      )}
      <div className="filters">
        <input placeholder="Фильтр" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={chapter} onChange={(e) => setChapter(e.target.value)}>
          <option value="all">Все главы</option>
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={String(n)}>
              Глава {n}
            </option>
          ))}
        </select>
        <select value={region} onChange={(e) => setRegion(e.target.value)}>
          <option value="all">Все регионы</option>
          {regions.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
        <select value={collection} onChange={(e) => setCollection(e.target.value)}>
          <option value="all">Все коллекции</option>
          {content.collections.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nameEn}
            </option>
          ))}
        </select>
        <select value={character} onChange={(e) => setCharacter(e.target.value)}>
          <option value="all">Любой персонаж</option>
          <option value="Jason">Jason</option>
          <option value="Lucia">Lucia</option>
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">Все статусы</option>
          <option value="todo">Не найдено</option>
          <option value="done">Найдено</option>
        </select>
        <select value={missable} onChange={(e) => setMissable(e.target.value)}>
          <option value="all">Пропуск: любой</option>
          <option value="yes">Только пропускаемые</option>
        </select>
        <label className="chip toggle-chip">
          <input type="checkbox" checked={now} onChange={(e) => setNow(e.target.checked)} />
          <span className="switch" aria-hidden="true" />
          доступно и не найдено
        </label>
      </div>
      <p className="meta">{items.length} записей</p>
      {items.length > 120 && !q && chapter === 'all' && region === 'all' && status === 'all' && collection === 'all' && (
        <p className="meta">Показаны первые 120. Введите фильтр, чтобы найти нужную точку.</p>
      )}
      {(items.length > 120 && !q && chapter === 'all' && region === 'all' && status === 'all' && collection === 'all'
        ? items.slice(0, 120)
        : items
      ).map((item) => (
        <ItemRow key={item.id} item={item} />
      ))}
    </div>
  );
}

function Chapters() {
  const { content } = useApp();
  const active = useActive();
  if (!content || !active) return null;
  return (
    <div className="page">
      <h1>Сюжетные главы</h1>
      <div className="grid cards">
        {content.chapters.map((chapter) => {
          const locked = active.player.settings.spoilerMode === 'safe' && chapter.number > active.player.currentChapter;
          return (
            <NavLink key={chapter.id} to={`/chapters/${chapter.number}`} className="card">
              <div className="meta">Глава {chapter.number}</div>
              <h2 className={locked ? 'spoiler' : ''}>{chapter.nameRu}</h2>
              <p className={`lede ${locked ? 'spoiler' : ''}`}>{chapter.nameEn}</p>
            </NavLink>
          );
        })}
      </div>
    </div>
  );
}

function ChapterPage() {
  const { content } = useApp();
  const active = useActive();
  const { id } = useParams();
  if (!content || !active) return null;
  const chapter = content.chapters.find((c) => String(c.number) === id);
  if (!chapter) return <p className="page">Глава не найдена</p>;
  const locked = active.player.settings.spoilerMode === 'safe' && chapter.number > active.player.currentChapter;
  const related = content.items.filter((item) => (item.chapterAvailable || item.spoilerChapter) === chapter.number);
  return (
    <div className="page">
      <p className="meta">Глава {chapter.number}</p>
      <h1 className={locked ? 'spoiler' : ''}>
        {chapter.nameRu} <span className="meta">{chapter.nameEn}</span>
      </h1>
      <p className={`lede ${locked ? 'spoiler' : ''}`}>{chapter.summaryRu}</p>
      <div className="grid two">
        <div className="card">
          <h2>Особенности</h2>
          <ul>
            {chapter.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <h3>Персонажи</h3>
          <p>{chapter.characters.join(', ')}</p>
          <h3>Территории</h3>
          <p>{chapter.territories.join(', ')}</p>
        </div>
        <div className="card warn">
          <h2>Точка невозврата</h2>
          {chapter.pointOfNoReturn ? (
            <>
              <p>
                {chapter.pointOfNoReturn.nameRu} / {chapter.pointOfNoReturn.nameEn}
              </p>
              <p>{chapter.pointOfNoReturn.warningRu}</p>
            </>
          ) : (
            <p>Отдельной подтверждённой точки невозврата нет.</p>
          )}
          <h3>Можно пропустить</h3>
          <ul>
            {chapter.missableNotes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <h2>Связанный контент</h2>
        {related.map((item) => (
          <ItemRow key={item.id} item={item} blur={locked} />
        ))}
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <h2>Источники главы</h2>
        <SourceLinks sources={chapter.sources} />
      </div>
    </div>
  );
}

function Before() {
  const { content } = useApp();
  const active = useActive();
  const [hide, setHide] = useState(active?.player.settings.hideCompletedBeforeNext || false);
  if (!content || !active) return null;
  const groups = ['must', 'missable', 'recommended', 'later', 'locked', 'unconfirmed'] as const;
  const labels: Record<(typeof groups)[number], string> = {
    must: 'Обязательно перед переходом',
    missable: 'Можно безвозвратно пропустить',
    recommended: 'Рекомендуется сейчас',
    later: 'Можно позже',
    locked: 'Пока недоступно',
    unconfirmed: 'Доступность не подтверждена'
  };
  const chapter = active.player.currentChapter;
  return (
    <div className="page">
      <h1>Перед следующей главой</h1>
      <p className="lede">
        Список для главы {chapter}. Предупреждения текущей главы видны даже в режиме без спойлеров.
      </p>
      <label className="chip toggle-chip">
        <input type="checkbox" checked={hide} onChange={(e) => setHide(e.target.checked)} />
        <span className="switch" aria-hidden="true" />
        скрыть выполненное
      </label>
      {groups.map((group) => {
        const list = content.items.filter((item) => {
          const match = item.beforeNextChapter?.chapter === chapter && item.beforeNextChapter.group === group;
          if (!match) return false;
          if (hide && isDone(active, item.id)) return false;
          return true;
        });
        if (!list.length) return null;
        return (
          <div className="card" key={group} style={{ marginTop: 16 }}>
            <h2>{labels[group]}</h2>
            {list.map((item) => (
              <div key={item.id} className="item">
                <div className="thumb">{item.collectionNumber ?? '!'}</div>
                <div className="item-copy">
                  <NavLink to={`/item/${item.id}`} className="item-title">{item.nameRu}</NavLink>
                  <div className="meta">
                    {TYPE_LABELS[item.type]} {item.location ? `· ${item.location}` : ''}
                  </div>
                  {item.missableWarning && <p className="item-note">{item.missableWarning}</p>}
                  {item.locationSteps?.[0] && <p className="meta">{item.locationSteps[0]}</p>}
                </div>
                <ProgressCheckbox id={item.id} />
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

function setCoverItem(id: string, nameEn: string, type: ContentItem['type'] = 'card'): ContentItem {
  return {
    id,
    type,
    nameRu: nameEn,
    nameEn: '',
    category: '',
    collectionId: id,
    sources: []
  };
}

function CardsHome() {
  const { content, players } = useApp();
  if (!content) return null;
  const cols = content.collections.filter((c) => c.type === 'cards');
  return (
    <div className="page">
      <h1>Коллекционные карточки</h1>
      <p className="lede">18 наборов, 480 карт. Для 100% достаточно любых 15 полных наборов. Цвета считаются отдельно.</p>
      <div className="face-grid" style={{ marginTop: 16 }}>
        {cols.map((col) => {
          const lav = collectionProgress(content.items, col.id, players.lavliet);
          const ali = collectionProgress(content.items, col.id, players.aliskagrace);
          return (
            <NavLink to={`/cards/${col.id}`} className="face-link" key={col.id}>
              <CollectibleFace item={setCoverItem(col.id, col.nameEn)} size="tile" />
              <div className="face-link-meta">
                <b>{col.nameRu}</b>
                <span className="meta">{col.itemCount} карт</span>
                <DualBars label="прогресс" lav={lav.done} ali={ali.done} total={col.itemCount} />
              </div>
            </NavLink>
          );
        })}
      </div>
    </div>
  );
}

function CardSet() {
  const { content } = useApp();
  const { collectionId } = useParams();
  const active = useActive();
  const [view, setView] = useState<'grid' | 'list'>('grid');
  if (!content || !active) return null;
  const col = content.collections.find((c) => c.id === collectionId);
  const cards = content.items.filter((i) => i.collectionId === collectionId);
  if (!col) return <p className="page">Набор не найден</p>;
  return (
    <div className="page">
      <h1>{col.nameRu}</h1>
      <p className="lede">{col.notesRu || col.nameEn}</p>
      <button className="chip" onClick={() => setView(view === 'grid' ? 'list' : 'grid')}>
        Вид: {view === 'grid' ? 'карточки' : 'список'}
      </button>
      {view === 'grid' ? (
        <div className="face-grid" style={{ marginTop: 16 }}>
          {cards.map((item) => (
            <NavLink
              key={item.id}
              to={`/item/${item.id}`}
              className={`face-link ${!visibleChapter(item, active.player.currentChapter, active.player.settings.spoilerMode) ? 'spoiler' : ''}`}
            >
              <FaceTile item={item} />
              <div className="face-link-meta">
                <b>{item.nameRu}</b>
                <span className="meta">{item.location || item.region || item.nameEn}</span>
              </div>
            </NavLink>
          ))}
        </div>
      ) : (
        cards.map((item) => (
          <ItemRow key={item.id} item={item} blur={!visibleChapter(item, active.player.currentChapter, active.player.settings.spoilerMode)} />
        ))
      )}
      {cards.length === 0 && <p>Подробные точки этого набора ещё добавляются из PowerPyx. Сам набор уже учитывается в прогрессе 15/18.</p>}
    </div>
  );
}

function BooksHome() {
  const { content } = useApp();
  const active = useActive();
  if (!content || !active) return null;
  const items = content.items.filter((i) => i.type === 'book' || i.type === 'book-swap');
  return (
    <div className="page">
      <h1>Книги, журналы и комиксы</h1>
      <p className="lede">27 изданий и книгообмен. Игра не ведёт удобный список прочитанного — отмечайте здесь. Обложки стилизованные: скриншоты игры не храним.</p>
      <div className="face-grid" style={{ marginTop: 16 }}>
        {items.map((item) => (
          <NavLink key={item.id} to={`/item/${item.id}`} className="face-link">
            <FaceTile item={item} />
            <div className="face-link-meta">
              <b>{item.nameRu}</b>
              <span className="meta">{item.location || item.region || item.nameEn}</span>
            </div>
          </NavLink>
        ))}
      </div>
    </div>
  );
}

function HuntsHome() {
  const { content } = useApp();
  const active = useActive();
  const { openMap } = useMapDialog();
  const [group, setGroup] = useState<'all' | HuntGroup>('all');
  const [priority, setPriority] = useState<'all' | HuntPriority>('all');
  const [status, setStatus] = useState('todo');
  const [chapter, setChapter] = useState('all');
  if (!content || !active) return null;
  const items = content.items.filter((item) => {
    if (!isHuntItem(item)) return false;
    if (!visibleChapter(item, active.player.currentChapter, active.player.settings.spoilerMode)) return false;
    if (group !== 'all' && item.huntGroup !== group) return false;
    if (priority !== 'all' && item.huntPriority !== priority) return false;
    if (chapter !== 'all' && String(item.chapterAvailable || item.spoilerChapter || '') !== chapter) return false;
    if (status === 'todo' && isDone(active, item.id)) return false;
    if (status === 'done' && !isDone(active, item.id)) return false;
    return true;
  });
  const mapLayers =
    group === 'weapon' ? (['weapon'] as const) : group === 'vehicle' ? undefined : group === 'treasure' || group === 'mystic' || group === 'location' ? (['secret'] as const) : undefined;
  return (
    <div className="page">
      <h1>Секреты и редкости</h1>
      <p className="lede">
        Только то, ради чего стоит свернуть с сюжета: именное оружие, редкий транспорт, сокровища и скрытые цепочки. Обычные магазинные стволы и все 557 машин сюда не входят.
      </p>
      <button
        type="button"
        className="chip"
        onClick={() => openMap({ layers: mapLayers ? [...mapLayers] : ['weapon', 'secret'] })}
      >
        Открыть карту находок
      </button>
      <div className="filters" style={{ marginTop: 12 }}>
        <select value={group} onChange={(e) => setGroup(e.target.value as 'all' | HuntGroup)}>
          <option value="all">Все категории</option>
          {Object.entries(HUNT_GROUP_LABELS).map(([id, label]) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
        <select value={priority} onChange={(e) => setPriority(e.target.value as 'all' | HuntPriority)}>
          <option value="all">Любой приоритет</option>
          {Object.entries(HUNT_PRIORITY_LABELS).map(([id, label]) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
        <select value={chapter} onChange={(e) => setChapter(e.target.value)}>
          <option value="all">Все главы</option>
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={String(n)}>
              Глава {n}
            </option>
          ))}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="todo">Ещё не найдено</option>
          <option value="done">Найдено</option>
          <option value="all">Все</option>
        </select>
      </div>
      <p className="meta">{items.length} находок</p>
      {items.map((item) => (
        <ItemRow key={item.id} item={item} />
      ))}
    </div>
  );
}

function WeaponsHome() {
  const { content } = useApp();
  const active = useActive();
  const { openMap } = useMapDialog();
  const [mapPickups, setMapPickups] = useState(false);
  if (!content || !active) return null;
  const all = content.items.filter((i) => i.type === 'weapon');
  const items = all.filter((item) => (mapPickups ? true : isHuntItem(item) || !isMapHydrated(item)));
  return (
    <div className="page">
      <h1>Оружие</h1>
      <p className="lede">
        Сначала именные и сюжетные варианты. Обычные точки с карты — отдельным переключателем; игровые скриншоты не храним.
      </p>
      <div className="filters">
        <button type="button" className="chip" onClick={() => openMap({ layers: ['weapon'] })}>
          Открыть карту оружия
        </button>
        <label className="chip toggle-chip">
          <input type="checkbox" checked={mapPickups} onChange={(e) => setMapPickups(e.target.checked)} />
          <span className="switch" aria-hidden="true" />
          точки с карты
        </label>
      </div>
      <p className="meta">{items.length} карточек</p>
      <div className="face-grid" style={{ marginTop: 16 }}>
        {items.map((item) => (
          <NavLink key={item.id} to={`/item/${item.id}`} className="face-link">
            <FaceTile item={item} />
            <div className="face-link-meta">
              <b title={item.nameEn}>{item.nameRu}</b>
              <span className="meta">{item.huntPriority ? HUNT_PRIORITY_LABELS[item.huntPriority] : item.location || item.category || item.nameEn}</span>
            </div>
          </NavLink>
        ))}
      </div>
    </div>
  );
}

function Guide() {
  const { id } = useParams();
  const { content, players } = useApp();
  const active = useActive();
  const { openMap } = useMapDialog();
  const [light, setLight] = useState<string | null>(null);
  if (!content || !active) return null;
  const item = content.items.find((i) => i.id === id);
  if (!item) return <p className="page">Объект не найден</p>;
  const blur = !visibleChapter(item, active.player.currentChapter, active.player.settings.spoilerMode);
  const related = (item.relatedIds || []).map((rid) => content.items.find((entry) => entry.id === rid)).filter(Boolean) as ContentItem[];
  const mapLayer = layerForContent(item.type);
  return (
    <div className="page">
      <p className="meta">
        {TYPE_LABELS[item.type]} {item.collectionId ? `· ${item.collectionId}` : ''} {item.collectionNumber ? `· #${item.collectionNumber}` : ''}
        {item.huntPriority ? ` · ${HUNT_PRIORITY_LABELS[item.huntPriority]}` : ''}
      </p>
      <h1 className={blur ? 'spoiler' : ''}>
        {item.nameRu} <span className="meta">{item.nameEn}</span>
      </h1>
      <div className="guide-actions">
        <ProgressCheckbox id={item.id} />
        <FavoriteButton id={item.id} />
        <button
          type="button"
          className="chip"
          onClick={() => openMap({ q: item.nameEn, focus: item.id, layers: mapLayer ? [mapLayer] : undefined })}
        >
          На карте
        </button>
      </div>
      {item.huntTags && item.huntTags.length > 0 && (
        <div className="hunt-tags">
          {item.huntTags.map((tag) => (
            <span key={tag} className="hunt-tag">
              {HUNT_TAG_LABELS[tag] || tag}
            </span>
          ))}
        </div>
      )}
      {item.whyHuntRu && <p className={blur ? 'spoiler' : ''}>{item.whyHuntRu}</p>}
      {(usesCollectibleFace(item) || item.location) && (
        <div className={`guide-hero ${blur ? 'spoiler' : ''}`}>
          {usesCollectibleFace(item) && <CollectibleFace item={item} size="hero" />}
          <PoiMedia item={item} />
        </div>
      )}
      {!usesCollectibleFace(item) && !item.location && (
        <div className={blur ? 'spoiler' : ''}>
          <PoiMedia item={item} />
        </div>
      )}
      <div className={`grid two ${blur ? 'spoiler' : ''}`}>
        <div className="card">
          <p>{item.summaryRu}</p>
          {item.location && <p><b>Место:</b> {item.location}</p>}
          {item.region && <p><b>Регион:</b> {item.region}</p>}
          {item.characterRequired && <p><b>Персонаж:</b> {item.characterRequired}</p>}
          {item.chapterAvailable && <p><b>Глава:</b> {item.chapterAvailable}</p>}
          {item.timeOfDay && <p><b>Время:</b> {item.timeOfDay}</p>}
          {item.missable && <p className="warn" style={{ padding: 8 }}>Пропускаемое. {item.missableUntil || item.missableWarning}</p>}
          {item.conflicts && <p><b>Расхождение источников:</b> {item.conflicts}</p>}
          {item.locationSteps && (
            <>
              <h3>Маршрут</h3>
              <ol>
                {item.locationSteps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </>
          )}
          {item.walkthrough && item.walkthrough.length > 0 && (
            <>
              <h3>Прохождение</h3>
              <ol>
                {item.walkthrough.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </>
          )}
          {item.stages && item.stages.length > 0 && (
            <>
              <h3>Этапы</h3>
              {item.stages.map((stage) => (
                <div key={stage.id} className="hunt-stage">
                  <ProgressCheckbox id={stage.id} />
                  <div>
                    <b>{stage.nameRu}</b>
                    {stage.detailRu && <p className="meta">{stage.detailRu}</p>}
                  </div>
                </div>
              ))}
            </>
          )}
          {item.extraMarks?.includes('garage') && (
            <label className="hunt-stage">
              <ProgressCheckbox id={extraMarkId(item.id, 'garage')} />
              <span>Сохранено в гараже</span>
            </label>
          )}
          {item.extraMarks?.includes('sold') && (
            <label className="hunt-stage">
              <ProgressCheckbox id={extraMarkId(item.id, 'sold')} />
              <span>Продано</span>
            </label>
          )}
        </div>
        <div className="card">
          <CompareDots item={item} a={players.lavliet} b={players.aliskagrace} />
          <h3>Источники</h3>
          <SourceLinks sources={item.sources} />
          <PhotoGuideLinks item={item} />
          {item.videos?.map((v) => (
            <p key={v.url}>
              <a href={v.url} target="_blank" rel="noreferrer">
                {v.title} {v.timecode || ''}
              </a>
            </p>
          ))}
          {item.images?.map((img) => (
            <button key={img.src} className="btn" onClick={() => setLight(img.src)}>
              {img.caption}
            </button>
          ))}
          <Notes id={item.id} />
          {related.length > 0 && (
            <>
              <h3>Связанное</h3>
              {related.map((entry) => (
                <ItemRow key={entry.id} item={entry} blur={blur} />
              ))}
            </>
          )}
        </div>
      </div>
      {light && (
        <div className="lightbox" onClick={() => setLight(null)}>
          <img src={light} alt="" />
        </div>
      )}
    </div>
  );
}

function ComparePage() {
  const { content, players } = useApp();
  const [mode, setMode] = useState<'all' | 'both' | 'none' | 'one'>('all');
  if (!content) return null;
  const a = players.lavliet;
  const b = players.aliskagrace;
  const rows = content.items.filter((item) => {
    const la = isDone(a, item.id);
    const al = isDone(b, item.id);
    if (mode === 'both') return la && al;
    if (mode === 'none') return !la && !al;
    if (mode === 'one') return la !== al;
    return true;
  });
  return (
    <div className="page">
      <h1>Сравнение Lavliet и AliskaGrace</h1>
      <div className="filters">
        <button className="chip" onClick={() => setMode('all')}>все</button>
        <button className="chip" onClick={() => setMode('both')}>нашли оба</button>
        <button className="chip" onClick={() => setMode('none')}>никто</button>
        <button className="chip" onClick={() => setMode('one')}>только один</button>
      </div>
      <table className="compare">
        <thead>
          <tr>
            <th>Предмет</th>
            <th>Lavliet</th>
            <th>AliskaGrace</th>
          </tr>
        </thead>
        <tbody>
          {rows.slice(0, 400).map((item) => (
            <tr key={item.id}>
              <td>
                <NavLink to={`/item/${item.id}`}>{item.nameRu}</NavLink>
              </td>
              <td className={isDone(a, item.id) ? 'ok' : 'no'}>{isDone(a, item.id) ? 'Найдено' : 'Не найдено'}</td>
              <td className={isDone(b, item.id) ? 'ok' : 'no'}>{isDone(b, item.id) ? 'Найдено' : 'Не найдено'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SourcesPage() {
  const { content } = useApp();
  if (!content) return null;
  const russian = content.sourceGuides.filter((guide) => guide.lang === 'ru');
  const english = content.sourceGuides.filter((guide) => guide.lang === 'en');
  return (
    <div className="page">
      <h1>Источники</h1>
      <p className="lede">
        Ссылки, по которым сверстан справочник. Сначала русскоязычные гайды, затем английские оригиналы. Это не официальные материалы Rockstar.
      </p>
      <h2>На русском</h2>
      <div className="grid cards">
        {russian.map((guide) => (
          <a key={guide.id} className="card" href={guide.url} target="_blank" rel="noreferrer">
            <div className="meta">RU</div>
            <h2>{guide.nameRu}</h2>
            <p className="lede">{guide.notesRu}</p>
          </a>
        ))}
      </div>
      <h2 style={{ marginTop: 24 }}>На английском</h2>
      <div className="grid cards">
        {english.map((guide) => (
          <a key={guide.id} className="card" href={guide.url} target="_blank" rel="noreferrer">
            <div className="meta">EN</div>
            <h2>{guide.nameRu}</h2>
            <p className="lede">{guide.notesRu}</p>
          </a>
        ))}
      </div>
    </div>
  );
}

function MapPage() {
  const { content } = useApp();
  if (!content) return null;
  return (
    <div className="page">
      <h1>Интерактивная карта</h1>
      <p className="lede">
        Тайлы, точки и скриншоты — Open GTA 6 Map (CC BY 4.0). Свои GPS мы не рисуем; фото в репозиторий не копируем.
      </p>
      <LeonidaMap items={content.items} />
      <h2 style={{ marginTop: 28 }}>Другие карты</h2>
      <div className="grid cards">
        {content.mapLinks.map((link) => (
          <a key={link.url} className="card" href={link.url} target="_blank" rel="noreferrer">
            <h2>{link.name}</h2>
            <p className="lede">{link.notesRu}</p>
          </a>
        ))}
      </div>
    </div>
  );
}

function SearchPage() {
  const { content } = useApp();
  const active = useActive();
  const q = new URLSearchParams(useLocation().search).get('q') || '';
  if (!content || !active) return null;
  const items = content.items.filter(
    (item) => searchHaystack(item).includes(q.toLowerCase()) && visibleChapter(item, active.player.currentChapter, active.player.settings.spoilerMode)
  );
  return (
    <div className="page">
      <h1>Поиск</h1>
      <p className="lede">{q ? `Результаты для «${q}»` : 'Введите запрос в верхней строке.'}</p>
      {items.map((item) => (
        <ItemRow key={item.id} item={item} />
      ))}
    </div>
  );
}

function SettingsPage() {
  const { saveChapter, saveSettings, toast, refresh, activeId } = useApp();
  const active = useActive();
  const [confirm, setConfirm] = useState('');
  if (!active || !activeId) return null;
  return (
    <div className="page">
      <h1>Настройки {active.player.name}</h1>
      <div className="card">
        <h2>Текущая глава</h2>
        <select value={active.player.currentChapter} onChange={(e) => saveChapter(Number(e.target.value))}>
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>
              Глава {n}
            </option>
          ))}
        </select>
        <h2>Спойлеры</h2>
        <select
          value={active.player.settings.spoilerMode}
          onChange={(e) => saveSettings({ spoilerMode: e.target.value as 'safe' | 'all' })}
        >
          <option value="safe">Без спойлеров будущих глав</option>
          <option value="all">Показать весь контент</option>
        </select>
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <h2>Экспорт и импорт</h2>
        <p className="lede">
          Галочки сами пишутся в <code>data/progress.json</code>. Закоммитьте этот файл, чтобы перенести сохранения на другой компьютер.
        </p>
        <button
          className="btn"
          onClick={async () => {
            const data = await api.exportState(activeId);
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${activeId}-progress.json`;
            a.click();
          }}
        >
          Скачать JSON
        </button>
        <input
          type="file"
          accept="application/json"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            try {
              const payload = JSON.parse(await file.text());
              await api.importState(activeId, payload);
              await refresh();
              toast('Прогресс импортирован');
            } catch (error) {
              toast(error instanceof Error ? error.message : 'Импорт не удался', 'err');
            }
          }}
        />
      </div>
      <div className="card warn" style={{ marginTop: 16 }}>
        <h2>Сброс прогресса</h2>
        <p>Введите RESET и подтвердите. Только этот игрок.</p>
        <input value={confirm} onChange={(e) => setConfirm(e.target.value)} />
        <button
          className="btn danger"
          onClick={async () => {
            if (confirm !== 'RESET') return;
            try {
              await api.reset(activeId);
              await refresh();
              toast('Прогресс сброшен');
              setConfirm('');
            } catch (error) {
              toast(error instanceof Error ? error.message : 'Сброс не удался', 'err');
            }
          }}
        >
          Сбросить
        </button>
      </div>
    </div>
  );
}

function FavoritesPage() {
  const { content } = useApp();
  const active = useActive();
  if (!content || !active) return null;
  const items = content.items.filter((i) => active.favorites.includes(i.id));
  return (
    <div className="page">
      <h1>Избранное</h1>
      {items.map((item) => (
        <ItemRow key={item.id} item={item} />
      ))}
    </div>
  );
}

export function App() {
  const { activeId, loading } = useApp();
  if (loading) return <div className="profile-gate">Загрузка Leonida…</div>;
  if (!activeId) return <ProfileGate />;
  return (
    <MapDialogProvider>
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/chapters" element={<Chapters />} />
        <Route path="/chapters/:id" element={<ChapterPage />} />
        <Route path="/missions" element={<Catalog types={['story-mission']} title="Сюжетные задания" lede="91 миссия по PC Gamer. Галочки общие с главами." />} />
        <Route path="/side" element={<Catalog types={['side-mission', 'stranger']} title="Дополнительные задания" lede="Побочное и незнакомцы. Часть исчезает с главой." />} />
        <Route path="/before" element={<Before />} />
        <Route path="/cards" element={<CardsHome />} />
        <Route path="/cards/:collectionId" element={<CardSet />} />
        <Route path="/books" element={<BooksHome />} />
        <Route path="/collectibles" element={<Catalog types={['collectible', 'waink', 'meditation', 'flamingo']} title="Другие коллекции" lede="Фламинго, WAiNK, стрит-арт. Не путать с официальными 100%." />} />
        <Route path="/weapons" element={<WeaponsHome />} />
        <Route
          path="/places"
          element={
            <Catalog
              types={['place']}
              title="Места"
              lede="Магазины, еда, дома и ориентиры с Open GTA 6 Map. Названия как в источнике, координаты не выдуманы."
            />
          }
        />
        <Route
          path="/activities"
          element={
            <Catalog
              types={['activity', 'stunt']}
              title="Активности"
              lede="Трюки, кольца, рыбалка и прочие занятия с карты. Отмечайте прогресс здесь или в попапе на карте."
            />
          }
        />
        <Route path="/vehicles" element={<Catalog types={['vehicle']} title="Транспорт" lede="Подтверждённые уникальные машины и счётчики 277/280." />} />
        <Route path="/secrets" element={<HuntsHome />} />
        <Route path="/events" element={<Catalog types={['random-event']} title="Случайные события" lede="Песочные часы и неподтверждённые ивенты помечены отдельно." />} />
        <Route path="/races" element={<Catalog types={['race']} title="Гонки" lede="Уличные гонки и Top Fun дроны." />} />
        <Route path="/challenges" element={<Catalog types={['challenge']} title="Испытания" lede="80 испытаний, для 100% достаточно 70." />} />
        <Route path="/heists" element={<Catalog types={['heist', 'robbery']} title="Ограбления" lede="Сюжетные хесты и эндгейм-хранилища." />} />
        <Route path="/minigames" element={<Catalog types={['minigame']} title="Мини-игры" lede="Консоль, аркады, мини-гольф." />} />
        <Route path="/achievements" element={<Catalog types={['achievement']} title="Достижения и трофеи" lede="55 трофеев. Ни один не пропускается для платины." />} />
        <Route path="/completion" element={<Catalog types={['completion']} title="Прохождение на 100%" lede="Официальный чек-лист PowerPyx. Это не процент приложения." />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/sources" element={<SourcesPage />} />
        <Route path="/compare" element={<ComparePage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/item/:id" element={<Guide />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
    </MapDialogProvider>
  );
}
