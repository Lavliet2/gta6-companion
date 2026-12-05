export const PLAYER_IDS = ['lavliet', 'aliskagrace'] as const;
export type PlayerId = (typeof PLAYER_IDS)[number];

export type ContentType =
  | 'chapter'
  | 'story-mission'
  | 'side-mission'
  | 'stranger'
  | 'card'
  | 'book'
  | 'book-swap'
  | 'collectible'
  | 'weapon'
  | 'vehicle'
  | 'secret'
  | 'random-event'
  | 'race'
  | 'challenge'
  | 'heist'
  | 'minigame'
  | 'achievement'
  | 'activity'
  | 'waink'
  | 'meditation'
  | 'flamingo'
  | 'stunt'
  | 'robbery'
  | 'completion'
  | 'style'
  | 'place';

export type CharacterRequired = 'Jason' | 'Lucia' | 'both' | 'either' | null;

export type BeforeGroup =
  | 'must'
  | 'missable'
  | 'recommended'
  | 'later'
  | 'locked'
  | 'unconfirmed';

export type HuntPriority = 'must' | 'worth' | 'explore';
export type HuntGroup = 'weapon' | 'vehicle' | 'treasure' | 'quest' | 'mystic' | 'location' | 'reward';
export type HuntTag =
  | 'exclusive'
  | 'one-of-kind'
  | 'unique-look'
  | 'unique-stats'
  | 'missable'
  | 'free'
  | 'secret-reward'
  | 'collectible'
  | 'easter-egg'
  | 'permanent-bonus';

export interface SourceRef {
  name: string;
  url: string;
  checkedAt: string;
}

export interface SourceGuide {
  id: string;
  nameRu: string;
  lang: 'ru' | 'en';
  url: string;
  topics: string[];
  notesRu: string;
  checkedAt: string;
}

export interface LocationSpot {
  id: string;
  region?: string;
  place: string;
  steps: string[];
  visualLandmarks?: string[];
  accessNotes?: string;
  chapterAvailable?: number;
  missable?: boolean;
  missableUntil?: string;
}

export interface VideoRef {
  title: string;
  url: string;
  timecode?: string;
}

export interface ImageRef {
  src: string;
  caption: string;
  source?: string;
  sourceUrl?: string;
}

export interface ContentItem {
  id: string;
  type: ContentType;
  nameRu: string;
  nameEn: string;
  category: string;
  summaryEn?: string;
  summaryRu?: string;
  collectionId?: string;
  collectionNumber?: number;
  color?: string;
  variant?: string;
  rarity?: string;
  region?: string;
  location?: string;
  locations?: LocationSpot[];
  locationSteps?: string[];
  visualLandmarks?: string[];
  chapterAvailable?: number;
  chapterRequired?: number;
  spoilerChapter?: number;
  characterRequired?: CharacterRequired;
  prerequisites?: string[];
  walkthrough?: string[];
  stages?: { id: string; nameRu: string; nameEn?: string; detailRu?: string; chapterAvailable?: number }[];
  huntPriority?: HuntPriority;
  huntGroup?: HuntGroup;
  huntTags?: HuntTag[];
  whyHuntRu?: string;
  extraMarks?: Array<'garage' | 'sold'>;
  rewards?: string[];
  alternatives?: string[];
  missable?: boolean;
  missableUntil?: string;
  missableWarning?: string;
  canDoLater?: boolean;
  skipWarning?: string;
  beforeNextChapter?: {
    chapter: number;
    group: BeforeGroup;
  };
  images?: ImageRef[];
  videos?: VideoRef[];
  sources: SourceRef[];
  conflicts?: string;
  notes?: string;
  relatedIds?: string[];
  cost?: string;
  features?: string[];
  repeatable?: boolean;
  timeOfDay?: string;
  mapHint?: string;
  officialPercent?: boolean;
  requiredFor100?: boolean;
  requiredCount?: number;
  totalCount?: number;
}

export interface CollectionSet {
  id: string;
  nameRu: string;
  nameEn: string;
  type: string;
  itemCount: number;
  requiredFor100?: boolean;
  notesRu?: string;
  image?: string;
  sources: SourceRef[];
}

export interface Chapter {
  id: string;
  number: number;
  nameRu: string;
  nameEn: string;
  summaryRu: string;
  characters: string[];
  territories: string[];
  features: string[];
  nextChapterConditions: string[];
  pointOfNoReturn?: {
    missionId: string;
    nameRu: string;
    nameEn: string;
    warningRu: string;
  };
  missableNotes: string[];
  laterNotes: string[];
  sources: SourceRef[];
}

export interface PlayerSettings {
  spoilerMode: 'safe' | 'all';
  hideCompletedBeforeNext: boolean;
  cardView: 'grid' | 'list';
}

export interface PlayerRecord {
  id: PlayerId;
  name: string;
  avatar: string;
  currentChapter: number;
  settings: PlayerSettings;
  createdAt: string;
}

export interface ProgressRecord {
  contentId: string;
  completed: boolean;
  completedAt: string | null;
}

export interface PlayerState {
  player: PlayerRecord;
  progress: Record<string, ProgressRecord>;
  favorites: string[];
  notes: Record<string, string>;
}

export interface ProgressSnapshot {
  version: 1;
  updatedAt: string;
  players: Record<PlayerId, PlayerState>;
}

export interface GameContent {
  generatedAt: string;
  sourcesCheckedAt: string;
  disclaimerRu: string;
  chapters: Chapter[];
  collections: CollectionSet[];
  items: ContentItem[];
  mapLinks: { name: string; url: string; notesRu: string }[];
  sourceGuides: SourceGuide[];
}
