import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { GameContent, PlayerId, PlayerState } from '@shared/types';
import { api } from './api';

const PROFILE_KEY = 'gta6.profile';

type Toast = { id: number; text: string; kind: 'ok' | 'err' };

interface AppState {
  content: GameContent | null;
  players: Record<PlayerId, PlayerState | null>;
  activeId: PlayerId | null;
  loading: boolean;
  toasts: Toast[];
  setActiveId: (id: PlayerId) => void;
  refresh: () => Promise<void>;
  toggleProgress: (contentId: string, completed: boolean) => Promise<void>;
  toggleFavorite: (contentId: string, favorite: boolean) => Promise<void>;
  saveNote: (contentId: string, text: string) => Promise<void>;
  saveChapter: (chapter: number) => Promise<void>;
  saveSettings: (patch: Partial<PlayerState['player']['settings']>) => Promise<void>;
  toast: (text: string, kind?: 'ok' | 'err') => void;
}

const Ctx = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<GameContent | null>(null);
  const [players, setPlayers] = useState<Record<PlayerId, PlayerState | null>>({
    lavliet: null,
    aliskagrace: null
  });
  const [activeId, setActiveIdState] = useState<PlayerId | null>(() => {
    const stored = localStorage.getItem(PROFILE_KEY);
    return stored === 'lavliet' || stored === 'aliskagrace' ? stored : null;
  });
  const [loading, setLoading] = useState(true);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toast = useCallback((text: string, kind: 'ok' | 'err' = 'ok') => {
    const id = Date.now() + Math.random();
    setToasts((list) => [...list.slice(-3), { id, text, kind }]);
    setTimeout(() => setToasts((list) => list.filter((item) => item.id !== id)), 4200);
  }, []);

  const refresh = useCallback(async () => {
    const [game, lavliet, aliskagrace] = await Promise.all([
      api.content(),
      api.state('lavliet'),
      api.state('aliskagrace')
    ]);
    setContent(game);
    setPlayers({ lavliet, aliskagrace });
  }, []);

  useEffect(() => {
    refresh()
      .catch((error: Error) => toast(error.message, 'err'))
      .finally(() => setLoading(false));
  }, [refresh, toast]);

  const setActiveId = useCallback((id: PlayerId) => {
    localStorage.setItem(PROFILE_KEY, id);
    setActiveIdState(id);
  }, []);

  const toggleProgress = useCallback(
    async (contentId: string, completed: boolean) => {
      if (!activeId) return;
      const saved = await api.setProgress(activeId, contentId, completed);
      setPlayers((prev) => {
        const current = prev[activeId];
        if (!current) return prev;
        const progress = { ...current.progress };
        if (saved.completed) progress[contentId] = saved;
        else delete progress[contentId];
        return { ...prev, [activeId]: { ...current, progress } };
      });
    },
    [activeId]
  );

  const toggleFavorite = useCallback(
    async (contentId: string, favorite: boolean) => {
      if (!activeId) return;
      await api.setFavorite(activeId, contentId, favorite);
      setPlayers((prev) => {
        const current = prev[activeId];
        if (!current) return prev;
        const favorites = favorite
          ? [...new Set([...current.favorites, contentId])]
          : current.favorites.filter((id) => id !== contentId);
        return { ...prev, [activeId]: { ...current, favorites } };
      });
    },
    [activeId]
  );

  const saveNote = useCallback(
    async (contentId: string, text: string) => {
      if (!activeId) return;
      await api.setNote(activeId, contentId, text);
      setPlayers((prev) => {
        const current = prev[activeId];
        if (!current) return prev;
        const notes = { ...current.notes };
        if (text.trim()) notes[contentId] = text;
        else delete notes[contentId];
        return { ...prev, [activeId]: { ...current, notes } };
      });
    },
    [activeId]
  );

  const saveChapter = useCallback(
    async (chapter: number) => {
      if (!activeId) return;
      const player = await api.patchPlayer(activeId, { currentChapter: chapter });
      setPlayers((prev) => {
        const current = prev[activeId];
        if (!current) return prev;
        return { ...prev, [activeId]: { ...current, player: { ...current.player, ...player } } };
      });
    },
    [activeId]
  );

  const saveSettings = useCallback(
    async (patch: Partial<PlayerState['player']['settings']>) => {
      if (!activeId) return;
      const player = await api.patchPlayer(activeId, { settings: patch });
      setPlayers((prev) => {
        const current = prev[activeId];
        if (!current) return prev;
        return { ...prev, [activeId]: { ...current, player } };
      });
    },
    [activeId]
  );

  const value = useMemo(
    () => ({
      content,
      players,
      activeId,
      loading,
      toasts,
      setActiveId,
      refresh,
      toggleProgress,
      toggleFavorite,
      saveNote,
      saveChapter,
      saveSettings,
      toast
    }),
    [
      content,
      players,
      activeId,
      loading,
      toasts,
      setActiveId,
      refresh,
      toggleProgress,
      toggleFavorite,
      saveNote,
      saveChapter,
      saveSettings,
      toast
    ]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useApp outside provider');
  return ctx;
}

export function useActive(): PlayerState | null {
  const { players, activeId } = useApp();
  return activeId ? players[activeId] : null;
}
