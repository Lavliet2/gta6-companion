import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Chapter, CollectionSet, ContentItem, GameContent } from '../shared/types.ts';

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

  return {
    generatedAt: new Date().toISOString(),
    sourcesCheckedAt: '2026-12-05',
    disclaimerRu:
      'Это неофициальный домашний справочник. Контент собран по открытым гайдам после релиза игры 19 ноября 2026 года. Неподтверждённые данные не добавлялись. Официальный процент прохождения в игре и процент контента в этом приложении считаются отдельно.',
    chapters,
    collections,
    items,
    mapLinks
  };
}

export const contentIndex = (() => {
  const content = loadGameContent();
  const ids = new Set(content.items.map((item) => item.id));
  for (const chapter of content.chapters) ids.add(chapter.id);
  return { content, ids };
})();
