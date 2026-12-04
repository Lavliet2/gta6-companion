import type { GameContent, PlayerRecord, PlayerSettings, PlayerState, ProgressRecord } from '@shared/types';

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) },
    ...init
  });
  if (!response.ok) {
    let message = 'Ошибка сервера';
    try {
      const body = (await response.json()) as { error?: string };
      if (body.error) message = body.error;
    } catch {
      /* ignore */
    }
    throw new Error(message);
  }
  return response.json() as Promise<T>;
}

export const api = {
  content: () => request<GameContent>('/api/content'),
  players: () => request<PlayerRecord[]>('/api/players'),
  state: (id: string) => request<PlayerState>(`/api/players/${id}/state`),
  patchPlayer: (id: string, body: { currentChapter?: number; settings?: Partial<PlayerSettings> }) =>
    request<PlayerRecord>(`/api/players/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  setProgress: (id: string, contentId: string, completed: boolean) =>
    request<ProgressRecord>(`/api/players/${id}/progress/${encodeURIComponent(contentId)}`, {
      method: 'PUT',
      body: JSON.stringify({ completed })
    }),
  setFavorite: (id: string, contentId: string, favorite: boolean) =>
    request<{ contentId: string; favorite: boolean }>(
      `/api/players/${id}/favorites/${encodeURIComponent(contentId)}`,
      { method: favorite ? 'PUT' : 'DELETE' }
    ),
  setNote: (id: string, contentId: string, text: string) =>
    request(`/api/players/${id}/notes/${encodeURIComponent(contentId)}`, {
      method: 'PUT',
      body: JSON.stringify({ text })
    }),
  reset: (id: string) =>
    request<PlayerState>(`/api/players/${id}/reset`, { method: 'POST', body: JSON.stringify({ confirm: 'RESET' }) }),
  exportState: (id: string) => request<PlayerState>(`/api/players/${id}/export`),
  importState: (id: string, payload: PlayerState) =>
    request<PlayerState>(`/api/players/${id}/import`, { method: 'POST', body: JSON.stringify(payload) }),
  compare: () => request<{ lavliet: PlayerState; aliskagrace: PlayerState }>('/api/compare')
};
