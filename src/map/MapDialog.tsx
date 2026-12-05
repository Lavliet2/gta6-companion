import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { useApp } from '../state';
import { LeonidaMap } from './LeonidaMap';
import type { MapLayerId } from './pois';

export type MapOpenOpts = {
  focus?: string;
  q?: string;
  layers?: MapLayerId[];
};

type MapDialogState = {
  openMap: (opts?: MapOpenOpts) => void;
  closeMap: () => void;
};

const MapDialogCtx = createContext<MapDialogState | null>(null);

export function useMapDialog(): MapDialogState {
  const ctx = useContext(MapDialogCtx);
  if (!ctx) throw new Error('MapDialogProvider missing');
  return ctx;
}

export function MapDialogProvider({ children }: { children: ReactNode }) {
  const { content } = useApp();
  const [open, setOpen] = useState(false);
  const [opts, setOpts] = useState<MapOpenOpts>({});

  const openMap = useCallback((next?: MapOpenOpts) => {
    setOpts(next || {});
    setOpen(true);
  }, []);

  const closeMap = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMap();
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, closeMap]);

  return (
    <MapDialogCtx.Provider value={{ openMap, closeMap }}>
      {children}
      {open && content && (
        <div className="map-modal" role="dialog" aria-modal="true" aria-label="Карта Леониды">
          <button type="button" className="map-modal-scrim" aria-label="Закрыть карту" onClick={closeMap} />
          <div className="map-modal-panel">
            <header className="map-modal-bar">
              <h2>Карта Леониды</h2>
              <button type="button" className="chip" onClick={closeMap}>
                Закрыть
              </button>
            </header>
            <LeonidaMap
              items={content.items}
              embedded
              focusId={opts.focus}
              initialQuery={opts.q}
              initialLayers={opts.layers}
              onNavigate={closeMap}
            />
          </div>
        </div>
      )}
    </MapDialogCtx.Provider>
  );
}
