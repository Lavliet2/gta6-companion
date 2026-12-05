import { useEffect, useState } from 'react';
import type { ContentItem } from '@shared/types';
import { layerForContent } from '@shared/poi-items';
import { LocationScene } from '../ui';
import { useMapDialog } from './MapDialog';
import { loadMapPois, matchPois, poiPhoto, type MapPoi } from './pois';

export function PoiMedia({ item }: { item: ContentItem }) {
  const { openMap } = useMapDialog();
  const [hits, setHits] = useState<MapPoi[] | null>(null);

  useEffect(() => {
    let alive = true;
    loadMapPois()
      .then((pois) => {
        if (alive) setHits(matchPois(item, pois).filter((poi) => poi.screenshot));
      })
      .catch(() => {
        if (alive) setHits([]);
      });
    return () => {
      alive = false;
    };
  }, [item.id]);

  const photos = (hits || []).slice(0, 4);
  const layer = layerForContent(item.type);
  const mapOpts = {
    focus: photos[0]?.id || item.id,
    q: item.nameEn,
    layers: layer ? [layer] : undefined
  };

  if (!photos.length) {
    if (!item.location) return null;
    return (
      <div className="poi-media">
        <LocationScene item={item} />
        <button type="button" className="btn primary" onClick={() => openMap(mapOpts)}>
          Открыть на карте
        </button>
      </div>
    );
  }

  return (
    <div className="poi-media">
      <div className="poi-photos">
        {photos.map((poi) => {
          const src = poiPhoto(poi);
          if (!src) return null;
          return (
            <figure key={poi.id}>
              <img src={src} alt={poi.name} />
              <figcaption>
                {poi.name}
                {poi.area ? ` · ${poi.area}` : ''}
              </figcaption>
            </figure>
          );
        })}
      </div>
      <button type="button" className="btn primary" onClick={() => openMap(mapOpts)}>
        Открыть на карте
      </button>
      <p className="meta">Фото с Open GTA 6 Map (CC BY 4.0). Скриншоты у нас не хранятся.</p>
    </div>
  );
}
