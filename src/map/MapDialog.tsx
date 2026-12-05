import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { useApp } from '../state';
import { LeonidaMap } from './LeonidaMap';
import { warmMapData, type MapLayerId } from './pois';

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
  const [mounted, setMounted] = useState(false);
  const [opts, setOpts] = useState<MapOpenOpts>({});

  const openMap = useCallback((next?: MapOpenOpts) => {
    setOpts(next || {});
    setMounted(true);
    setOpen(true);
  }, []);

  const closeMap = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!content) return;
    warmMapData();
    const idle = window.setTimeout(() => setMounted(true), 1200);
    return () => window.clearTimeout(idle);
  }, [content]);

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
      {content && mounted && (
        <div
          className={`map-modal${open ? '' : ' is-dormant'}`}
          role="dialog"
          aria-modal={open}
          aria-hidden={!open}
          aria-label="Карта Леониды"
          inert={!open}
        >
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
              active={open}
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
