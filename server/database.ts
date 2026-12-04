import fs from 'node:fs';
import path from 'node:path';
import Database from 'better-sqlite3';
import type { PlayerId, PlayerRecord, PlayerSettings, PlayerState, ProgressRecord } from '../shared/types.ts';

const DATA_DIR = process.env.DATA_DIR || path.resolve(process.cwd(), 'data');
const DB_PATH = path.join(DATA_DIR, 'progress.db');

const DEFAULT_SETTINGS: PlayerSettings = {
  spoilerMode: 'safe',
  hideCompletedBeforeNext: false,
  cardView: 'grid'
};

const SEED_PLAYERS: Array<{ id: PlayerId; name: string; avatar: string }> = [
  { id: 'lavliet', name: 'Lavliet', avatar: '/images/avatars/lavliet.svg' },
  { id: 'aliskagrace', name: 'AliskaGrace', avatar: '/images/avatars/aliskagrace.svg' }
];

let db: Database.Database;

export function getDb(): Database.Database {
  if (!db) {
    throw new Error('Database is not initialized');
  }
  return db;
}

export function initDatabase(): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  db = new Database(DB_PATH);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');

  db.exec(`
    CREATE TABLE IF NOT EXISTS players (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL UNIQUE,
      avatar TEXT NOT NULL,
      current_chapter INTEGER NOT NULL DEFAULT 1,
      settings TEXT NOT NULL DEFAULT '{}',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS progress (
      player_id TEXT NOT NULL,
      content_id TEXT NOT NULL,
      completed INTEGER NOT NULL DEFAULT 1,
      completed_at TEXT,
      PRIMARY KEY (player_id, content_id),
      FOREIGN KEY (player_id) REFERENCES players(id)
    );

    CREATE TABLE IF NOT EXISTS favorites (
      player_id TEXT NOT NULL,
      content_id TEXT NOT NULL,
      PRIMARY KEY (player_id, content_id),
      FOREIGN KEY (player_id) REFERENCES players(id)
    );

    CREATE TABLE IF NOT EXISTS notes (
      player_id TEXT NOT NULL,
      content_id TEXT NOT NULL,
      text TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (player_id, content_id),
      FOREIGN KEY (player_id) REFERENCES players(id)
    );
  `);

  const insert = db.prepare(`
    INSERT OR IGNORE INTO players (id, name, avatar, current_chapter, settings, created_at)
    VALUES (@id, @name, @avatar, 1, @settings, @createdAt)
  `);

  const seed = db.transaction(() => {
    for (const player of SEED_PLAYERS) {
      insert.run({
        id: player.id,
        name: player.name,
        avatar: player.avatar,
        settings: JSON.stringify(DEFAULT_SETTINGS),
        createdAt: new Date().toISOString()
      });
    }
  });
  seed();
}

function parseSettings(raw: string): PlayerSettings {
  try {
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

function mapPlayer(row: {
  id: PlayerId;
  name: string;
  avatar: string;
  current_chapter: number;
  settings: string;
  created_at: string;
}): PlayerRecord {
  return {
    id: row.id,
    name: row.name,
    avatar: row.avatar,
    currentChapter: row.current_chapter,
    settings: parseSettings(row.settings),
    createdAt: row.created_at
  };
}

export function listPlayers(): PlayerRecord[] {
  return getDb()
    .prepare('SELECT * FROM players ORDER BY name')
    .all()
    .map((row) => mapPlayer(row as Parameters<typeof mapPlayer>[0]));
}

export function getPlayer(id: string): PlayerRecord | null {
  const row = getDb().prepare('SELECT * FROM players WHERE id = ?').get(id) as
    | Parameters<typeof mapPlayer>[0]
    | undefined;
  return row ? mapPlayer(row) : null;
}

export function updatePlayer(
  id: string,
  patch: { currentChapter?: number; settings?: Partial<PlayerSettings> }
): PlayerRecord {
  const player = getPlayer(id);
  if (!player) {
    throw new Error('Player not found');
  }
  const nextSettings = { ...player.settings, ...patch.settings };
  const nextChapter = patch.currentChapter ?? player.currentChapter;
  getDb()
    .prepare('UPDATE players SET current_chapter = ?, settings = ? WHERE id = ?')
    .run(nextChapter, JSON.stringify(nextSettings), id);
  return getPlayer(id)!;
}

export function getPlayerState(id: string): PlayerState | null {
  const player = getPlayer(id);
  if (!player) return null;

  const progressRows = getDb()
    .prepare('SELECT content_id, completed, completed_at FROM progress WHERE player_id = ?')
    .all(id) as Array<{ content_id: string; completed: number; completed_at: string | null }>;

  const favoriteRows = getDb()
    .prepare('SELECT content_id FROM favorites WHERE player_id = ?')
    .all(id) as Array<{ content_id: string }>;

  const noteRows = getDb()
    .prepare('SELECT content_id, text FROM notes WHERE player_id = ?')
    .all(id) as Array<{ content_id: string; text: string }>;

  const progress: Record<string, ProgressRecord> = {};
  for (const row of progressRows) {
    progress[row.content_id] = {
      contentId: row.content_id,
      completed: Boolean(row.completed),
      completedAt: row.completed_at
    };
  }

  const notes: Record<string, string> = {};
  for (const row of noteRows) {
    notes[row.content_id] = row.text;
  }

  return {
    player,
    progress,
    favorites: favoriteRows.map((row) => row.content_id),
    notes
  };
}

export function setProgress(playerId: string, contentId: string, completed: boolean): ProgressRecord {
  if (completed) {
    const completedAt = new Date().toISOString();
    getDb()
      .prepare(
        `INSERT INTO progress (player_id, content_id, completed, completed_at)
         VALUES (?, ?, 1, ?)
         ON CONFLICT(player_id, content_id)
         DO UPDATE SET completed = 1, completed_at = excluded.completed_at`
      )
      .run(playerId, contentId, completedAt);
    return { contentId, completed: true, completedAt };
  }

  getDb().prepare('DELETE FROM progress WHERE player_id = ? AND content_id = ?').run(playerId, contentId);
  return { contentId, completed: false, completedAt: null };
}

export function setFavorite(playerId: string, contentId: string, favorite: boolean): void {
  if (favorite) {
    getDb()
      .prepare('INSERT OR IGNORE INTO favorites (player_id, content_id) VALUES (?, ?)')
      .run(playerId, contentId);
    return;
  }
  getDb().prepare('DELETE FROM favorites WHERE player_id = ? AND content_id = ?').run(playerId, contentId);
}

export function setNote(playerId: string, contentId: string, text: string): void {
  if (!text.trim()) {
    getDb().prepare('DELETE FROM notes WHERE player_id = ? AND content_id = ?').run(playerId, contentId);
    return;
  }
  getDb()
    .prepare(
      `INSERT INTO notes (player_id, content_id, text, updated_at)
       VALUES (?, ?, ?, ?)
       ON CONFLICT(player_id, content_id)
       DO UPDATE SET text = excluded.text, updated_at = excluded.updated_at`
    )
    .run(playerId, contentId, text, new Date().toISOString());
}

export function resetPlayer(playerId: string): void {
  const tx = getDb().transaction(() => {
    getDb().prepare('DELETE FROM progress WHERE player_id = ?').run(playerId);
    getDb().prepare('DELETE FROM favorites WHERE player_id = ?').run(playerId);
    getDb().prepare('DELETE FROM notes WHERE player_id = ?').run(playerId);
    getDb()
      .prepare('UPDATE players SET current_chapter = 1, settings = ? WHERE id = ?')
      .run(JSON.stringify(DEFAULT_SETTINGS), playerId);
  });
  tx();
}

export function exportPlayer(playerId: string): PlayerState {
  const state = getPlayerState(playerId);
  if (!state) throw new Error('Player not found');
  return state;
}

export function importPlayer(playerId: string, payload: Partial<PlayerState> & { progress?: Record<string, ProgressRecord> }): PlayerState {
  const player = getPlayer(playerId);
  if (!player) throw new Error('Player not found');

  const tx = getDb().transaction(() => {
    if (payload.player?.currentChapter || payload.player?.settings) {
      updatePlayer(playerId, {
        currentChapter: payload.player.currentChapter,
        settings: payload.player.settings
      });
    }

    getDb().prepare('DELETE FROM progress WHERE player_id = ?').run(playerId);
    getDb().prepare('DELETE FROM favorites WHERE player_id = ?').run(playerId);
    getDb().prepare('DELETE FROM notes WHERE player_id = ?').run(playerId);

    const insertProgress = getDb().prepare(
      'INSERT INTO progress (player_id, content_id, completed, completed_at) VALUES (?, ?, ?, ?)'
    );
    for (const record of Object.values(payload.progress ?? {})) {
      if (!record.contentId) continue;
      insertProgress.run(playerId, record.contentId, record.completed ? 1 : 0, record.completedAt);
    }

    const insertFavorite = getDb().prepare('INSERT OR IGNORE INTO favorites (player_id, content_id) VALUES (?, ?)');
    for (const contentId of payload.favorites ?? []) {
      insertFavorite.run(playerId, contentId);
    }

    const insertNote = getDb().prepare(
      'INSERT INTO notes (player_id, content_id, text, updated_at) VALUES (?, ?, ?, ?)'
    );
    for (const [contentId, text] of Object.entries(payload.notes ?? {})) {
      insertNote.run(playerId, contentId, text, new Date().toISOString());
    }
  });
  tx();

  return getPlayerState(playerId)!;
}
