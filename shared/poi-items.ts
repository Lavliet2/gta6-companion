import { translateCategory, translatePoiName, translatePoiText } from './map-i18n.ts';
import type { ContentItem, ContentType, SourceRef } from './types.ts';

export type WorldPoi = {
  id: string;
  kind: string;
  type: string;
  name: string;
  description?: string;
  area?: string;
  region?: string;
};

const MAP_SOURCE: SourceRef = {
  name: 'Open GTA 6 Map',
  url: 'https://github.com/fbritoferreira/gta6',
  checkedAt: '2026-12-05'
};

const PLACE_KINDS = new Set([
  'shop',
  'food',
  'hotel',
  'safehouse',
  'transport',
  'civic',
  'building',
  'leisure',
  'bank',
  'store',
  'fence',
  'payday'
]);

const ACTIVITY_KINDS = new Set([
  'stunt',
  'hoop',
  'drone',
  'fishing',
  'hunting',
  'bridge',
  'knife',
  'basejump',
  'range',
  'arcade',
  'smash',
  'gang'
]);

function poiType(kind: string): ContentType | null {
  if (kind === 'weapon') return 'weapon';
  if (kind === 'race') return 'race';
  if (kind === 'event') return 'random-event';
  if (kind === 'meditation') return 'meditation';
  if (ACTIVITY_KINDS.has(kind)) return 'activity';
  if (PLACE_KINDS.has(kind)) return 'place';
  return null;
}

export function isTrackablePoi(poi: Pick<WorldPoi, 'kind'>): boolean {
  return poiType(poi.kind) !== null;
}

export function poiToContentItem(poi: WorldPoi): ContentItem | null {
  const type = poiType(poi.kind);
  if (!type) return null;
  const categoryEn = poi.type || poi.kind;
  const summaryEn = (poi.description || categoryEn || poi.name).trim();
  return {
    id: poi.id,
    type,
    nameRu: translatePoiName(poi.name, categoryEn),
    nameEn: poi.name,
    category: translateCategory(categoryEn) || categoryEn,
    summaryEn,
    summaryRu: translatePoiText(summaryEn),
    location: poi.area,
    region: poi.region,
    canDoLater: true,
    sources: [MAP_SOURCE]
  };
}

export function layerForContent(type: ContentItem['type']): 'weapon' | 'shop' | 'activity' | 'card' | 'magazine' | 'secret' | undefined {
  if (type === 'weapon') return 'weapon';
  if (type === 'place') return 'shop';
  if (type === 'card') return 'card';
  if (type === 'book' || type === 'book-swap') return 'magazine';
  if (type === 'secret' || type === 'collectible') return 'secret';
  if (
    type === 'activity' ||
    type === 'race' ||
    type === 'random-event' ||
    type === 'meditation' ||
    type === 'stunt'
  ) {
    return 'activity';
  }
  return undefined;
}
