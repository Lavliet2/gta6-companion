import type { ContentItem } from '@shared/types';

export const MAP_ASSET_BASE = 'https://fbritoferreira.github.io/gta6';

export type MapPoi = {
  id: string;
  kind: string;
  type: string;
  name: string;
  x: number;
  y: number;
  description?: string;
  screenshot?: string | null;
  area?: string;
  region?: string;
};

export type MapLayerId = 'card' | 'magazine' | 'weapon' | 'waink' | 'secret' | 'shop' | 'activity';

export const MAP_LAYERS: Array<{ id: MapLayerId; label: string; color: string; kinds: string[] }> = [
  { id: 'card', label: 'Карточки', color: '#ffd166', kinds: ['card'] },
  { id: 'magazine', label: 'Журналы', color: '#c77dff', kinds: ['magazine', 'bookswap'] },
  { id: 'weapon', label: 'Оружие', color: '#8d99ae', kinds: ['weapon'] },
  { id: 'waink', label: 'WAiNK', color: '#7ae582', kinds: ['waink'] },
  { id: 'secret', label: 'Секреты', color: '#ffb703', kinds: ['package', 'meteorite', 'treasure', 'bottle', 'mural', 'streetart', 'underwater', 'flamingo'] },
  { id: 'shop', label: 'Места', color: '#80ed99', kinds: ['shop', 'food', 'store', 'safehouse', 'hotel', 'transport', 'civic', 'building'] },
  { id: 'activity', label: 'Активности', color: '#4cc9f0', kinds: ['stunt', 'hoop', 'race', 'drone', 'meditation', 'fishing', 'hunting', 'event', 'bridge', 'knife', 'basejump', 'range', 'arcade'] }
];

const KIND_LAYER = new Map(MAP_LAYERS.flatMap((layer) => layer.kinds.map((kind) => [kind, layer.id] as const)));
const KIND_COLOR = new Map(MAP_LAYERS.flatMap((layer) => layer.kinds.map((kind) => [kind, layer.color] as const)));

let cache: MapPoi[] | null = null;
let pending: Promise<MapPoi[]> | null = null;

export async function loadMapPois(): Promise<MapPoi[]> {
  if (cache) return cache;
  if (pending) return pending;
  pending = (async () => {
    const urls = ['/api/map/locations', `${MAP_ASSET_BASE}/data/locations.json`];
    let lastError: unknown;
    for (const url of urls) {
      try {
        const response = await fetch(url, { cache: 'force-cache' });
        if (!response.ok) continue;
        const data = (await response.json()) as MapPoi[];
        if (Array.isArray(data) && data.length) {
          cache = data;
          return data;
        }
      } catch (error) {
        lastError = error;
      }
    }
    throw lastError instanceof Error ? lastError : new Error('Не удалось загрузить точки карты');
  })();
  try {
    return await pending;
  } finally {
    pending = null;
  }
}

export function warmMapData() {
  void loadMapPois().catch(() => undefined);
}

export function poiPhoto(poi: MapPoi): string | null {
  if (!poi.screenshot) return null;
  if (poi.screenshot.startsWith('http')) return poi.screenshot;
  return `${MAP_ASSET_BASE}/${poi.screenshot.replace(/^\//, '')}`;
}

export function poiLayer(poi: MapPoi): MapLayerId | null {
  return KIND_LAYER.get(poi.kind) ?? null;
}

export function poiColor(poi: MapPoi): string {
  return KIND_COLOR.get(poi.kind) || '#ff4fa3';
}

function norm(value: string): string {
  return value
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[^a-z0-9а-яё]+/gi, ' ')
    .replace(/\s+\d+$/g, '')
    .trim();
}

function kindCompatible(item: ContentItem, poi: MapPoi): boolean {
  if (item.type === 'card') return poi.kind === 'card';
  if (item.type === 'book' || item.type === 'book-swap') return poi.kind === 'magazine' || poi.kind === 'bookswap';
  if (item.type === 'weapon') return poi.kind === 'weapon';
  if (item.type === 'waink') return poi.kind === 'waink';
  if (item.type === 'flamingo') return poi.kind === 'flamingo';
  if (item.type === 'vehicle') return poi.kind === 'vehicle';
  if (item.type === 'secret') return ['package', 'meteorite', 'treasure', 'bottle', 'mural', 'streetart'].includes(poi.kind);
  return true;
}

export function matchPois(item: ContentItem, pois: MapPoi[]): MapPoi[] {
  const needle = norm(item.nameEn || item.nameRu);
  if (needle.length < 4) return [];
  return pois.filter((poi) => {
    if (!kindCompatible(item, poi)) return false;
    const hay = norm(poi.name);
    return hay.includes(needle) || needle.includes(hay);
  });
}

export function matchItem(poi: MapPoi, items: ContentItem[]): ContentItem | undefined {
  const hay = norm(poi.name);
  return items.find((item) => {
    if (!kindCompatible(item, poi)) return false;
    const needle = norm(item.nameEn || item.nameRu);
    return needle.length >= 4 && (hay.includes(needle) || needle.includes(hay));
  });
}
