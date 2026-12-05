import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { PLAYER_IDS, type PlayerId, type PlayerSettings } from '../shared/types.ts';
import {
  exportPlayer,
  getPlayer,
  getPlayerState,
  importPlayer,
  initDatabase,
  listPlayers,
  resetPlayer,
  setFavorite,
  setNote,
  setProgress,
  updatePlayer
} from './database.ts';
import { contentIndex, getMapLocations, hydrateMapWorld } from './content.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '0.0.0.0';

initDatabase();
const { content, ids: contentIds } = contentIndex;

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '2mb' }));

function isPlayerId(value: string): value is PlayerId {
  return (PLAYER_IDS as readonly string[]).includes(value);
}

function requirePlayer(req: express.Request, res: express.Response, next: express.NextFunction): void {
  const id = String(req.params.id || '');
  if (!isPlayerId(id) || !getPlayer(id)) {
    res.status(404).json({ error: 'Игрок не найден' });
    return;
  }
  next();
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/content', (_req, res) => {
  res.json(content);
});

app.get('/api/players', (_req, res) => {
  res.json(listPlayers());
});

app.get('/api/players/:id', requirePlayer, (req, res) => {
  res.json(getPlayer(req.params.id));
});

app.patch('/api/players/:id', requirePlayer, (req, res) => {
  const body = req.body as { currentChapter?: number; settings?: Partial<PlayerSettings> };
  const currentChapter = body.currentChapter;
  if (currentChapter !== undefined && (!Number.isInteger(currentChapter) || currentChapter < 1 || currentChapter > 5)) {
    res.status(400).json({ error: 'Некорректный номер главы' });
    return;
  }
  if (body.settings?.spoilerMode && !['safe', 'all'].includes(body.settings.spoilerMode)) {
    res.status(400).json({ error: 'Некорректный режим спойлеров' });
    return;
  }
  try {
    res.json(updatePlayer(req.params.id, body));
  } catch {
    res.status(500).json({ error: 'Не удалось сохранить настройки' });
  }
});

app.get('/api/players/:id/state', requirePlayer, (req, res) => {
  res.json(getPlayerState(req.params.id));
});

app.put('/api/players/:id/progress/:contentId', requirePlayer, (req, res) => {
  const contentId = String(req.params.contentId || '');
  if (!contentIds.has(contentId)) {
    res.status(400).json({ error: 'Неизвестный игровой объект' });
    return;
  }
  const completed = Boolean((req.body as { completed?: boolean }).completed);
  try {
    res.json(setProgress(req.params.id, contentId, completed));
  } catch {
    res.status(500).json({ error: 'Не удалось сохранить прогресс' });
  }
});

app.put('/api/players/:id/favorites/:contentId', requirePlayer, (req, res) => {
  const contentId = String(req.params.contentId || '');
  if (!contentIds.has(contentId)) {
    res.status(400).json({ error: 'Неизвестный игровой объект' });
    return;
  }
  try {
    setFavorite(req.params.id, contentId, true);
    res.json({ contentId, favorite: true });
  } catch {
    res.status(500).json({ error: 'Не удалось добавить в избранное' });
  }
});

app.delete('/api/players/:id/favorites/:contentId', requirePlayer, (req, res) => {
  try {
    setFavorite(req.params.id, req.params.contentId, false);
    res.json({ contentId: req.params.contentId, favorite: false });
  } catch {
    res.status(500).json({ error: 'Не удалось убрать из избранного' });
  }
});

app.put('/api/players/:id/notes/:contentId', requirePlayer, (req, res) => {
  const contentId = String(req.params.contentId || '');
  if (!contentIds.has(contentId)) {
    res.status(400).json({ error: 'Неизвестный игровой объект' });
    return;
  }
  const text = String((req.body as { text?: string }).text || '');
  try {
    setNote(req.params.id, contentId, text);
    res.json({ contentId, text });
  } catch {
    res.status(500).json({ error: 'Не удалось сохранить заметку' });
  }
});

app.post('/api/players/:id/reset', requirePlayer, (req, res) => {
  const confirm = String((req.body as { confirm?: string }).confirm || '');
  if (confirm !== 'RESET') {
    res.status(400).json({ error: 'Нужно подтверждение RESET' });
    return;
  }
  try {
    resetPlayer(req.params.id);
    res.json(getPlayerState(req.params.id));
  } catch {
    res.status(500).json({ error: 'Не удалось сбросить прогресс' });
  }
});

app.get('/api/players/:id/export', requirePlayer, (req, res) => {
  res.json(exportPlayer(req.params.id));
});

app.post('/api/players/:id/import', requirePlayer, (req, res) => {
  try {
    res.json(importPlayer(req.params.id, req.body));
  } catch {
    res.status(500).json({ error: 'Не удалось импортировать прогресс' });
  }
});

app.get('/api/compare', (_req, res) => {
  res.json({
    lavliet: getPlayerState('lavliet'),
    aliskagrace: getPlayerState('aliskagrace')
  });
});

app.get('/api/map/locations', async (_req, res) => {
  try {
    const data = await getMapLocations();
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.json(data);
  } catch {
    res.status(502).json({ error: 'Карта временно недоступна' });
  }
});

const distDir = path.resolve(__dirname, '../dist');
if (fs.existsSync(distDir)) {
  app.use(
    express.static(distDir, {
      setHeaders(res, filePath) {
        if (filePath.endsWith('.html')) {
          res.setHeader('Cache-Control', 'no-store');
        }
      }
    })
  );
  app.get('/{*splat}', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

try {
  const added = await hydrateMapWorld();
  console.log(`Open GTA 6 Map world items: +${added}`);
} catch (error) {
  console.warn('Open GTA 6 Map world hydrate failed', error);
}

app.listen(PORT, HOST, () => {
  console.log(`GTA VI Companion listening on http://${HOST}:${PORT}`);
});
