import type { Chapter, ContentItem, GameContent, PlayerState } from '@shared/types';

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
  chapter: 'Глава'
};

export function isDone(state: PlayerState | null | undefined, id: string): boolean {
  return Boolean(state?.progress[id]?.completed);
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
    item.summaryRu,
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
  { to: '/vehicles', label: 'Транспорт', icon: 'car' },
  { to: '/secrets', label: 'Секреты', icon: 'spark' },
  { to: '/events', label: 'События', icon: 'dice' },
  { to: '/races', label: 'Гонки', icon: 'race' },
  { to: '/challenges', label: 'Испытания', icon: 'target' },
  { to: '/heists', label: 'Ограбления', icon: 'bank' },
  { to: '/minigames', label: 'Мини-игры', icon: 'game' },
  { to: '/achievements', label: 'Трофеи', icon: 'trophy' },
  { to: '/completion', label: '100%', icon: 'check' },
  { to: '/map', label: 'Карта', icon: 'map' },
  { to: '/compare', label: 'Сравнение', icon: 'users' },
  { to: '/favorites', label: 'Избранное', icon: 'heart' },
  { to: '/search', label: 'Поиск', icon: 'search' },
  { to: '/settings', label: 'Настройки', icon: 'gear' }
] as const;
