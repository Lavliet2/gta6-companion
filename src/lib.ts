import type { Chapter, ContentItem, GameContent, PlayerState, SourceRef } from '@shared/types';

export const TYPE_LABELS: Record<string, string> = {
  'story-mission': 'Сюжет',
  'side-mission': 'Дополнительно',
  stranger: 'Незнакомцы',
  card: 'Карточка',
  book: 'Книга',
  'book-swap': 'Книгообмен',
  collectible: 'Коллекция',
  weapon: 'Оружие',
  vehicle: 'Транспорт',
  secret: 'Секрет',
  'random-event': 'Случайное',
  race: 'Гонка',
  challenge: 'Испытание',
  heist: 'Ограбление',
  minigame: 'Мини-игра',
  achievement: 'Трофей',
  activity: 'Активность',
  waink: 'WAiNK',
  meditation: 'Медитация',
  flamingo: 'Фламинго',
  robbery: 'Ограбление',
  completion: '100%',
  style: 'Стиль',
  chapter: 'Глава',
  place: 'Место'
};

export function isDone(state: PlayerState | null | undefined, id: string): boolean {
  return Boolean(state?.progress[id]?.completed);
}

export function extraMarkId(itemId: string, mark: 'garage' | 'sold'): string {
  return `${itemId}:${mark}`;
}

export function isMapHydrated(item: ContentItem): boolean {
  return item.sources.length === 1 && item.sources[0]?.name === 'Open GTA 6 Map';
}

export function isHuntItem(item: ContentItem): boolean {
  return Boolean(item.huntPriority);
}

export const HUNT_PRIORITY_LABELS: Record<string, string> = {
  must: 'Обязательно найти',
  worth: 'Стоит найти',
  explore: 'Интересно исследовать'
};

export const HUNT_GROUP_LABELS: Record<string, string> = {
  weapon: 'Эксклюзивное оружие',
  vehicle: 'Редкий транспорт',
  treasure: 'Сокровища',
  quest: 'Секретные задания',
  mystic: 'Мистика',
  location: 'Скрытые локации',
  reward: 'Уникальные награды'
};

export const HUNT_TAG_LABELS: Record<string, string> = {
  exclusive: 'Эксклюзив',
  'one-of-kind': 'Единственный экземпляр',
  'unique-look': 'Уникальный вид',
  'unique-stats': 'Особые характеристики',
  missable: 'Можно пропустить',
  free: 'Можно взять бесплатно',
  'secret-reward': 'Награда за секрет',
  collectible: 'Коллекционная ценность',
  'easter-egg': 'Пасхалка',
  'permanent-bonus': 'Постоянный бонус'
};

export type ChapterFilter = 'now' | 'all' | '1' | '2' | '3' | '4' | '5';

export function itemChapter(item: ContentItem): number {
  return item.chapterAvailable ?? item.chapterRequired ?? 1;
}

export function itemArea(item: ContentItem): string | undefined {
  const loc = item.location?.trim();
  if (!loc) return undefined;
  const head = loc.split(/[,·/|]/)[0]?.trim();
  if (head && head.length >= 2 && head.length <= 48) return head;
  return loc.length <= 48 ? loc : undefined;
}

export function matchesChapter(item: ContentItem, chapter: ChapterFilter, currentChapter: number): boolean {
  const value = itemChapter(item);
  if (chapter === 'all') return true;
  if (chapter === 'now') return value <= currentChapter;
  return String(value) === chapter;
}

export function visibleChapter(item: ContentItem, currentChapter: number, spoilerMode: 'safe' | 'all'): boolean {
  if (spoilerMode === 'all') return true;
  const chapter = item.spoilerChapter ?? item.chapterAvailable ?? 1;
  return chapter <= currentChapter;
}

export function searchHaystack(item: ContentItem): string {
  return [
    item.nameRu,
    item.nameEn,
    item.category,
    item.collectionId,
    item.region,
    item.location,
    item.summaryEn,
    item.summaryRu,
    item.whyHuntRu,
    item.huntTags?.join(' '),
    item.locationSteps?.join(' '),
    item.walkthrough?.join(' '),
    item.characterRequired,
    item.color
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
}

export function chapterByNumber(content: GameContent, number: number): Chapter | undefined {
  return content.chapters.find((chapter) => chapter.number === number);
}

export function percent(done: number, total: number): number {
  if (!total) return 0;
  return Math.round((done / total) * 100);
}

export function collectionProgress(
  items: ContentItem[],
  collectionId: string,
  state: PlayerState | null | undefined
): { done: number; total: number } {
  const list = items.filter((item) => item.collectionId === collectionId);
  return { done: list.filter((item) => isDone(state, item.id)).length, total: list.length };
}

const SOURCE_LABELS: Record<string, string> = {
  PowerPyx: 'PowerPyx — гайды (англ.)',
  'PC Gamer': 'PC Gamer — список миссий (англ.)',
  'GTA DB': 'GTA DB — карта (англ.)',
  Leonipedia: 'Leonipedia — пропускаемое (англ.)',
  GamesRadar: 'GamesRadar — трофеи (англ.)',
  'Leonipedia citing Beebom': 'Leonipedia / Beebom (англ.)',
  'Leonipedia citing Dexerto': 'Leonipedia / Dexerto (англ.)',
  'Vice City Map Guide': 'Vice City Map Guide (англ.)'
};

export function sourceTitle(source: SourceRef): string {
  if (/[а-яё]/i.test(source.name)) return source.name;
  return SOURCE_LABELS[source.name] || `${source.name} (англ.)`;
}

export function sourceIsRussian(source: SourceRef): boolean {
  return (
    /[а-яё]/i.test(source.name) ||
    /\.(ru|su)\//i.test(source.url) ||
    /stopgame|gtals|libertycity|igromania|playground|dtf\.ru|battlepass|paradrew|progta6|showgamer|gta-top|vicecitydb|buckme|gta6notebook|games\.gg/i.test(
      source.url
    )
  );
}

export type FaceKind = 'sports' | 'wrestling' | 'dancers' | 'comics' | 'magazine' | 'novel' | 'weapon' | 'secret' | 'generic';
export type LocationKind = 'store' | 'table' | 'roof' | 'dock' | 'yard' | 'bedroom' | 'car' | 'night' | 'water' | 'bunker' | 'range' | 'generic';

const MAGAZINE_TITLES = new Set([
  'RX Men',
  'Off the Hook',
  '¡BOMBAZO!',
  'Body Copy',
  'Driveshaft',
  'PÊCHE',
  'High Rollerz',
  'Passion B.C.',
  'Lethal By Design',
  'Endowed',
  '11:59',
  'Foiled',
  'Manly Gaze',
  'Trigger Happy',
  'Help Me Help You Help Me'
]);

const COMIC_TITLES = new Set([
  'Dicked Down in Deep Space',
  'Special Friends Force',
  'Ratface',
  'Children of Wizard Wang',
  'The Johnsons'
]);

const SET_ART: Record<string, { kind: FaceKind; from: string; to: string; ink: string; brand: string }> = {
  'vice-city-flamingos': { kind: 'sports', from: '#ff4fa3', to: '#3ce0c8', ink: '#14010c', brand: 'Flamingos' },
  'vice-city-narcos': { kind: 'sports', from: '#c9a227', to: '#1f6b3a', ink: '#14010c', brand: 'Narcos' },
  'vice-city-manatees': { kind: 'sports', from: '#3ce0c8', to: '#1a4d8c', ink: '#041018', brand: 'Manatees' },
  'vice-city-club-de-futbol': { kind: 'sports', from: '#ff4fa3', to: '#f4eef6', ink: '#14010c', brand: 'VC Fútbol' },
  'liberty-city-swingers': { kind: 'sports', from: '#9b6bff', to: '#3b1d6e', ink: '#f4eef6', brand: 'Swingers' },
  'liberty-city-penetrators': { kind: 'sports', from: '#ff5d7a', to: '#1a0a10', ink: '#f4eef6', brand: 'Penetrators' },
  'liberty-city-wrath': { kind: 'sports', from: '#8b1e2d', to: '#1a0a10', ink: '#f4eef6', brand: 'Wrath' },
  'los-santos-corkers': { kind: 'sports', from: '#e2b84f', to: '#7a4a12', ink: '#14010c', brand: 'Corkers' },
  'los-santos-panic': { kind: 'sports', from: '#ff7a4a', to: '#5b1d3a', ink: '#14010c', brand: 'Panic' },
  'los-santos-pounders': { kind: 'sports', from: '#c4a574', to: '#3a2412', ink: '#14010c', brand: 'Pounders' },
  'backyard-wrestling': { kind: 'wrestling', from: '#ffe14a', to: '#111111', ink: '#111111', brand: 'Backyard' },
  'americas-next-top-hooker': { kind: 'dancers', from: '#ff4fa3', to: '#6b1048', ink: '#f4eef6', brand: 'ANTH' },
  'delights-dancers': { kind: 'dancers', from: '#ff7ac3', to: '#3ce0c8', ink: '#14010c', brand: 'Delights' },
  'jack-of-hearts-dancers': { kind: 'dancers', from: '#ff3b5c', to: '#14010c', ink: '#f4eef6', brand: 'Jack of Hearts' },
  'nine1nine-dancers': { kind: 'dancers', from: '#5ad0ff', to: '#9b6bff', ink: '#041018', brand: 'Nine1Nine' },
  'the-legends-of-ratface': { kind: 'comics', from: '#ffe14a', to: '#ff4fa3', ink: '#14010c', brand: 'Ratface' },
  'right-wing-americas-hero': { kind: 'comics', from: '#3b6bff', to: '#ff3b5c', ink: '#f4eef6', brand: 'Right Wing' },
  'ed-comics-universe': { kind: 'comics', from: '#ff7a4a', to: '#9b6bff', ink: '#14010c', brand: 'Ed Comics' },
  'magazines-books-comics': { kind: 'magazine', from: '#f4eef6', to: '#ff4fa3', ink: '#14010c', brand: 'Leonida Press' },
  'book-swaps': { kind: 'novel', from: '#c4a574', to: '#3a2412', ink: '#f4eef6', brand: 'Book Swap' }
};

export function faceArt(item: ContentItem): { kind: FaceKind; from: string; to: string; ink: string; brand: string } {
  if (item.collectionId && SET_ART[item.collectionId]) {
    const base = SET_ART[item.collectionId];
    if (item.type === 'book' || item.type === 'book-swap') {
      if (MAGAZINE_TITLES.has(item.nameEn)) return { ...base, kind: 'magazine', brand: item.nameEn };
      if (COMIC_TITLES.has(item.nameEn)) return { ...base, kind: 'comics', brand: item.nameEn };
      return { ...base, kind: 'novel', from: '#5b3a1a', to: '#c4a574', ink: '#f4eef6', brand: item.nameEn };
    }
    return base;
  }
  if (item.type === 'weapon') {
    const unique = /unique|уникальн/i.test(item.category) || Boolean(item.huntTags?.includes('exclusive') || item.huntTags?.includes('one-of-kind'));
    return {
      kind: 'weapon',
      from: unique ? '#d4af37' : '#8d99ae',
      to: '#2a2430',
      ink: '#f4eef6',
      brand: unique ? 'Unique' : 'Pickup'
    };
  }
  if (item.type === 'secret') return { kind: 'secret', from: '#3ce0c8', to: '#14131b', ink: '#f4eef6', brand: 'Secret' };
  return { kind: 'generic', from: '#ff4fa3', to: '#9b6bff', ink: '#f4eef6', brand: item.category };
}

export function usesCollectibleFace(item: ContentItem): boolean {
  return item.type === 'card' || item.type === 'book' || item.type === 'book-swap' || item.type === 'weapon' || item.type === 'secret';
}

export function locationKind(item: ContentItem): LocationKind {
  const hay = `${item.location || ''} ${item.locationSteps?.join(' ') || ''} ${item.summaryRu || ''}`.toLowerCase();
  if (/247|rack|стойк|xero|stop.?n.?snack|eager beaver|alpha convenience/.test(hay)) return 'store';
  if (/крыш|rooftop|helicopter|винт/.test(hay)) return 'roof';
  if (/причал|dock|палуб|boat|лодк/.test(hay)) return 'dock';
  if (/двор|yard/.test(hay)) return 'yard';
  if (/bed|кроват|спальн|motel room/.test(hay)) return 'bedroom';
  if (/багаж|trunk|машин/.test(hay)) return 'car';
  if (/нло|ufo|ночь|after 02|лесу|троп/.test(hay)) return 'night';
  if (/вод|ныр|underwater|dive/.test(hay)) return 'water';
  if (/бункер|люк|bunker|сейф/.test(hay)) return 'bunker';
  if (/bowling|боулинг|тир|range/.test(hay)) return 'range';
  if (/стол|table|бар|bar|кухн|офис/.test(hay)) return 'table';
  return 'generic';
}

export function locationKindLabel(kind: LocationKind): string {
  const labels: Record<LocationKind, string> = {
    store: 'Стойка в магазине',
    table: 'На столе в помещении',
    roof: 'На крыше',
    dock: 'На причале',
    yard: 'Во дворе',
    bedroom: 'В спальне / номере',
    car: 'В машине',
    night: 'Ночная точка',
    water: 'У воды / под водой',
    bunker: 'Укрытие / бункер',
    range: 'Зал / тир',
    generic: 'Точка в мире'
  };
  return labels[kind];
}

const TODAY = '2026-12-05';

export function photoGuides(item: ContentItem): SourceRef[] {
  const extra: SourceRef[] = [];
  if (item.type === 'card') {
    extra.push(
      { name: 'Paradrew — карточки с картой', url: 'https://paradrew.com/ru/gta-6/guides/collectible-cards/', checkedAt: TODAY },
      { name: 'Vice City DB — чек-лист карточек', url: 'https://vicecitydb.org/ru/collectibles/collectible-cards', checkedAt: TODAY },
      { name: 'GTA Top — коллекционные карточки', url: 'https://gta-top.com/ru/gta-6/collectibles/collectible-cards', checkedAt: TODAY }
    );
  }
  if (item.type === 'book' || item.type === 'book-swap') {
    extra.push(
      { name: 'PROGTA6 — журналы, книги и комиксы', url: 'https://progta6.ru/gaidy/zhurnaly-knigi-i-komiksy-gta-6', checkedAt: TODAY },
      { name: 'ShowGamer — все журналы', url: 'https://showgamer.com/guides/7816-vse-zhurnaly-knigi-i-komiksy-v-gta-6-gde-nayti-kollekcionnye-predmety', checkedAt: TODAY },
      { name: 'PowerPyx — magazines books comics', url: 'https://www.powerpyx.com/gta-6-all-magazines-books-comics-locations/', checkedAt: TODAY }
    );
  }
  if (item.type === 'weapon') {
    extra.push(
      { name: 'GTA Top — уникальное оружие', url: 'https://gta-top.com/ru/gta-6/unique-weapons', checkedAt: TODAY },
      { name: 'GTA 6 Notebook — секретное оружие', url: 'https://gta6notebook.com/ru/weapons/where-to-find-unique-and-secret-weapons-in-gta-6/', checkedAt: TODAY },
      { name: 'Games.gg — золотое оружие', url: 'https://games.gg/ru/grand-theft-auto-vi/guides/gta-6-%D0%B3%D0%B4%D0%B5-%D0%BD%D0%B0%D0%B9%D1%82%D0%B8-%D0%B2%D1%81%D0%B5-%D0%B7%D0%BE%D0%BB%D0%BE%D1%82%D0%BE%D0%B5-%D0%BE%D1%80%D1%83%D0%B6%D0%B8%D0%B5/', checkedAt: TODAY }
    );
  }
  if (item.type === 'secret') {
    extra.push({ name: 'BuckMe — секреты Леониды', url: 'https://buckme.pro/ru/secrets', checkedAt: TODAY });
  }
  const seen = new Set(item.sources.map((s) => s.url));
  return extra.filter((s) => !seen.has(s.url));
}

export const NAV = [
  { to: '/', label: 'Главная', icon: 'home' },
  { to: '/before', label: 'Перед главой', icon: 'alert' },
  { to: '/chapters', label: 'Главы', icon: 'book' },
  { to: '/missions', label: 'Сюжет', icon: 'flag' },
  { to: '/side', label: 'Дополнительно', icon: 'list' },
  { to: '/cards', label: 'Карточки', icon: 'cards' },
  { to: '/books', label: 'Книги', icon: 'library' },
  { to: '/collectibles', label: 'Коллекции', icon: 'gem' },
  { to: '/weapons', label: 'Оружие', icon: 'gun' },
  { to: '/places', label: 'Места', icon: 'pin' },
  { to: '/activities', label: 'Активности', icon: 'run' },
  { to: '/vehicles', label: 'Транспорт', icon: 'car' },
  { to: '/secrets', label: 'Секреты и редкости', icon: 'spark' },
  { to: '/events', label: 'События', icon: 'dice' },
  { to: '/races', label: 'Гонки', icon: 'race' },
  { to: '/challenges', label: 'Испытания', icon: 'target' },
  { to: '/heists', label: 'Ограбления', icon: 'bank' },
  { to: '/minigames', label: 'Мини-игры', icon: 'game' },
  { to: '/achievements', label: 'Трофеи', icon: 'trophy' },
  { to: '/completion', label: '100%', icon: 'check' },
  { to: '/map', label: 'Карта', icon: 'map' },
  { to: '/sources', label: 'Источники', icon: 'link' },
  { to: '/compare', label: 'Сравнение', icon: 'users' },
  { to: '/favorites', label: 'Избранное', icon: 'heart' },
  { to: '/search', label: 'Поиск', icon: 'search' },
  { to: '/settings', label: 'Настройки', icon: 'gear' }
] as const;
