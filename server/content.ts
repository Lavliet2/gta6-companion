import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Chapter, CollectionSet, ContentItem, GameContent, SourceGuide } from '../shared/types.ts';
import { isTrackablePoi, poiToContentItem, type WorldPoi } from '../shared/poi-items.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CONTENT_DIR = path.resolve(__dirname, '../content');

function readJson<T>(file: string, fallback: T): T {
  const full = path.join(CONTENT_DIR, file);
  if (!fs.existsSync(full)) return fallback;
  return JSON.parse(fs.readFileSync(full, 'utf8')) as T;
}

function mergeById<T extends { id: string }>(base: T[], extra: T[]): T[] {
  const map = new Map<string, T>();
  for (const item of [...base, ...extra]) {
    map.set(item.id, item);
  }
  return [...map.values()];
}

function extraMarkId(itemId: string, mark: 'garage' | 'sold'): string {
  return `${itemId}:${mark}`;
}

function registerProgressIds(ids: Set<string>, item: ContentItem) {
  ids.add(item.id);
  for (const stage of item.stages || []) ids.add(stage.id);
  for (const mark of item.extraMarks || []) ids.add(extraMarkId(item.id, mark));
}

export function loadGameContent(): GameContent {
  const chapters = readJson<Chapter[]>('chapters.json', []);
  const collections = mergeById(
    readJson<CollectionSet[]>('collections.json', []),
    readJson<CollectionSet[]>('collections-extra.json', [])
  );

  const itemFiles = [
    'missions.json',
    'missions-extra.json',
    'collectibles.json',
    'books.json',
    'books-extra.json',
    'weapons.json',
    'weapons-extra.json',
    'vehicles.json',
    'secrets.json',
    'secrets-extra.json',
    'activities.json',
    'activities-extra.json',
    'achievements.json',
    'meditations.json',
    'completion.json'
  ];

  let items: ContentItem[] = [];
  for (const file of itemFiles) {
    items = mergeById(items, readJson<ContentItem[]>(file, []));
  }

  const mapLinks = readJson<GameContent['mapLinks']>('map-links.json', []);
  const sourceGuides = readJson<SourceGuide[]>('sources.json', []);

  return {
    generatedAt: new Date().toISOString(),
    sourcesCheckedAt: '2026-12-05',
    disclaimerRu:
      'Это неофициальный домашний справочник. Контент собран по открытым гайдам после релиза игры 19 ноября 2026 года. Неподтверждённые данные не добавлялись. Официальный процент прохождения в игре и процент контента в этом приложении считаются отдельно.',
    chapters,
    collections,
    items,
    mapLinks,
    sourceGuides
  };
}

export const contentIndex = (() => {
  const content = loadGameContent();
  const ids = new Set<string>();
  for (const item of content.items) registerProgressIds(ids, item);
  for (const chapter of content.chapters) ids.add(chapter.id);
  return { content, ids };
})();

const MAP_LOCATIONS_URL = 'https://fbritoferreira.github.io/gta6/data/locations.json';
let mapLocationsCache: WorldPoi[] | null = null;

function normName(value: string): string {
  return value
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9а-яё]+/gi, ' ')
    .trim();
}

export async function getMapLocations(): Promise<WorldPoi[]> {
  if (mapLocationsCache) return mapLocationsCache;
  const response = await fetch(MAP_LOCATIONS_URL, {
    headers: { 'User-Agent': 'GTA6-Companion/1.0' }
  });
  if (!response.ok) throw new Error('Карта временно недоступна');
  const data = (await response.json()) as WorldPoi[];
  if (!Array.isArray(data)) throw new Error('Карта временно недоступна');
  mapLocationsCache = data;
  return data;
}

export async function hydrateMapWorld(): Promise<number> {
  const pois = await getMapLocations();
  const existingNames = [...contentIndex.content.items.map((item) => normName(item.nameEn || item.nameRu))].filter(
    (name) => name.length >= 4
  );
  let added = 0;
  for (const poi of pois) {
    if (!isTrackablePoi(poi) || contentIndex.ids.has(poi.id)) continue;
    const poiName = normName(poi.name);
    if (existingNames.some((name) => poiName.includes(name) || name.includes(poiName))) continue;
    const item = poiToContentItem(poi);
    if (!item) continue;
    contentIndex.content.items.push(item);
    registerProgressIds(contentIndex.ids, item);
    const addedName = normName(item.nameEn);
    if (addedName.length >= 4) existingNames.push(addedName);
    added += 1;
  }
  return added;
}
