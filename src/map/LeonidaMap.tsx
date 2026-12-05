import { useEffect, useMemo, useState } from 'react';
import { CircleMarker, MapContainer, Popup, TileLayer, useMap } from 'react-leaflet';
import { Link, useSearchParams } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { ContentItem } from '@shared/types';
import { translateCategory, translatePoiName, translatePoiText, needsCompanionTranslation } from '@shared/map-i18n';
import { isDone } from '../lib';
import { useActive } from '../state';
import { useUiPref } from '../prefs';
import { HideFoundSwitch, ProgressCheckbox, SourceThenTranslation } from '../ui';
import {
  MAP_ASSET_BASE,
  MAP_LAYERS,
  loadMapPois,
  matchItem,
  poiColor,
  poiLayer,
  poiPhoto,
  type MapLayerId,
  type MapPoi
} from './pois';

const DAY_TILES = `${MAP_ASSET_BASE}/tiles/day/{z}/{z},{y},{x}.webp`;
const NIGHT_TILES = `${MAP_ASSET_BASE}/tiles/night/{z}/{z},{y},{x}.webp`;
const MARKER_CAP = 1200;
const WORLD: L.LatLngBoundsExpression = [
  [0, 0],
  [-1024, 1024]
];

function ResizeFix({ active }: { active: boolean }) {
  const map = useMap();
  useEffect(() => {
    if (!active) return;
    const id = window.setTimeout(() => map.invalidateSize(), 40);
    return () => window.clearTimeout(id);
  }, [map, active]);
  return null;
}

function FitLand({ skip }: { skip: boolean }) {
  const map = useMap();
  useEffect(() => {
    if (skip) return;
    map.fitBounds(
      [
        [-160, 160],
        [-800, 832]
      ],
      { padding: [20, 20], maxZoom: 2 }
    );
  }, [map, skip]);
  return null;
}

function FlyTo({ poi, cluster }: { poi: MapPoi | null; cluster: MapPoi[] }) {
  const map = useMap();
  const key = `${poi?.id || ''}:${cluster.map((p) => p.id).join(',')}`;
  useEffect(() => {
    if (poi) {
      map.flyTo([-poi.y, poi.x], 5, { duration: 0.35 });
      return;
    }
    if (cluster.length === 1) {
      map.flyTo([-cluster[0].y, cluster[0].x], 5, { duration: 0.3 });
      return;
    }
    if (cluster.length > 1 && cluster.length <= 24) {
      const xs = cluster.map((p) => p.x);
      const ys = cluster.map((p) => p.y);
      map.fitBounds(
        [
          [-Math.max(...ys) - 8, Math.min(...xs) - 8],
          [-Math.min(...ys) + 8, Math.max(...xs) + 8]
        ],
        { padding: [40, 40], maxZoom: 5 }
      );
    }
  }, [map, key]);
  return null;
}

export function LeonidaMap({
  items,
  embedded = false,
  active: shown = true,
  focusId: focusProp,
  initialQuery,
  initialLayers,
  onNavigate
}: {
  items: ContentItem[];
  embedded?: boolean;
  active?: boolean;
  focusId?: string;
  initialQuery?: string;
  initialLayers?: MapLayerId[];
  onNavigate?: () => void;
}) {
  const active = useActive();
  const [params] = useSearchParams();
  const [pois, setPois] = useState<MapPoi[]>([]);
  const [error, setError] = useState('');
  const [night, setNight] = useState(true);
  const [hideFound] = useUiPref('hideFound');
  const [query, setQuery] = useState(initialQuery || (!embedded ? params.get('q') || '' : ''));
  const [layers, setLayers] = useState<MapLayerId[]>(initialLayers || ['card', 'magazine', 'weapon']);
  const focusId = focusProp || (!embedded ? params.get('focus') || params.get('id') || undefined : undefined);

  useEffect(() => {
    loadMapPois()
      .then(setPois)
      .catch((err: unknown) => setError(err instanceof Error ? err.message : 'Карта не загрузилась'));
  }, []);

  const layerKey = initialLayers?.join(',') ?? '';
  useEffect(() => {
    if (!shown) return;
    if (typeof initialQuery === 'string') setQuery(initialQuery);
    if (layerKey) setLayers(layerKey.split(',') as MapLayerId[]);
  }, [shown, initialQuery, layerKey]);

  const focus = useMemo(() => pois.find((poi) => poi.id === focusId) || null, [pois, focusId]);
  const focusLayer = focus ? poiLayer(focus) : null;
  const activeLayers = useMemo(() => {
    if (focusLayer && !layers.includes(focusLayer)) return [...layers, focusLayer];
    return layers;
  }, [layers, focusLayer]);

  const itemById = useMemo(() => new Map(items.map((item) => [item.id, item])), [items]);
  const progressIdFor = useMemo(() => {
    const byPoi = new Map<string, string>();
    for (const poi of pois) {
      const direct = itemById.get(poi.id);
      if (direct) {
        byPoi.set(poi.id, direct.id);
        continue;
      }
      const match = matchItem(poi, items);
      if (match) byPoi.set(poi.id, match.id);
    }
    return byPoi;
  }, [pois, items, itemById]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const tokens = q
      .replace(/[()]/g, ' ')
      .split(/[\s/-]+/)
      .filter((token) => token.length > 2 && !['bronze', 'silver', 'gold', 'the', 'and', 'card'].includes(token));
    const list = pois.filter((poi) => {
      const layer = poiLayer(poi);
      if (!layer || !activeLayers.includes(layer)) return false;
      const progressId = progressIdFor.get(poi.id);
      if (hideFound && progressId && isDone(active, progressId)) return false;
      if (!q) return true;
      const hay = `${poi.name} ${poi.type} ${poi.area || ''} ${poi.description || ''}`.toLowerCase();
      if (hay.includes(q)) return true;
      return tokens.length > 0 && tokens.every((token) => hay.includes(token));
    });
    if (focus && !list.some((poi) => poi.id === focus.id)) return [focus, ...list];
    return list;
  }, [pois, activeLayers, query, focus, hideFound, progressIdFor, active]);

  const visible = filtered.slice(0, MARKER_CAP);

  function toggle(id: MapLayerId) {
    setLayers((current) => (current.includes(id) ? current.filter((x) => x !== id) : [...current, id]));
  }

  if (error) {
    return (
      <div className="card warn">
        <p>{error}</p>
        <p className="meta">Откройте внешнюю карту из списка ниже — координаты мы не выдумываем.</p>
      </div>
    );
  }

  return (
    <div className={`leonida ${embedded ? 'leonida-embedded' : ''}`}>
      <div className="leonida-tools">
        <input
          className="search"
          value={query}
          placeholder="Найти точку на карте…"
          onChange={(event) => setQuery(event.target.value)}
        />
        <button type="button" className="chip" onClick={() => setNight((v) => !v)}>
          {night ? 'День' : 'Ночь'}
        </button>
        <HideFoundSwitch />
      </div>
      <div className="leonida-layers">
        {MAP_LAYERS.map((layer) => (
          <button
            key={layer.id}
            type="button"
            className={`chip ${activeLayers.includes(layer.id) ? 'on' : ''}`}
            style={{ borderColor: layer.color }}
            onClick={() => toggle(layer.id)}
          >
            {layer.label}
          </button>
        ))}
      </div>
      <p className="meta">
        {visible.length}
        {filtered.length > MARKER_CAP ? ` из ${filtered.length}` : ''} точек · Open GTA 6 Map (CC BY 4.0), координаты не выдуманы
        {filtered.length > MARKER_CAP ? ' · сузьте слой или поиск, чтобы увидеть остальные' : ''}
      </p>
      <div className="leonida-map">
        <MapContainer
          crs={L.CRS.Simple}
          center={[-480, 420]}
          zoom={2}
          minZoom={0}
          maxZoom={7}
          maxBounds={WORLD}
          maxBoundsViscosity={0.8}
          preferCanvas
          attributionControl
          style={{ height: '100%', width: '100%', background: '#0b1020' }}
        >
          <TileLayer
            key={night ? 'night' : 'day'}
            url={night ? NIGHT_TILES : DAY_TILES}
            tileSize={256}
            noWrap
            maxNativeZoom={5}
            keepBuffer={6}
            updateWhenZooming={false}
            crossOrigin="anonymous"
            attribution='Карта: <a href="https://github.com/fbritoferreira/gta6" target="_blank" rel="noreferrer">Open GTA 6 Map</a> (CC BY 4.0)'
          />
          <ResizeFix active={shown} />
          <FitLand skip={Boolean(focus) || query.trim().length > 0} />
          <FlyTo poi={focus} cluster={query.trim() ? visible : []} />
          {visible.map((poi) => {
              const color = poiColor(poi);
              const photo = poiPhoto(poi);
              const progressId = progressIdFor.get(poi.id);
              const match = items.find((item) => item.id === progressId);
              const found = Boolean(progressId && isDone(active, progressId));
              const nameRu = translatePoiName(poi.name, poi.type);
              const typeRu = translateCategory(poi.type) || poi.type;
              return (
                <CircleMarker
                  key={poi.id}
                  center={[-poi.y, poi.x]}
                  radius={focus?.id === poi.id ? 9 : found ? 5 : 6}
                  pathOptions={{
                    color,
                    weight: found ? 1 : 2,
                    fillOpacity: found ? 0.28 : 0.85,
                    fillColor: color,
                    opacity: found ? 0.55 : 1
                  }}
                >
                  <Popup maxWidth={280}>
                    {photo && <img className="map-photo" src={photo} alt="" />}
                    <b>{nameRu}</b>
                    {needsCompanionTranslation(poi.name, nameRu) && <p className="meta">{poi.name}</p>}
                    <p className="meta">
                      {typeRu}
                      {poi.area ? ` · ${poi.area}` : ''}
                      {found ? ' · найдено' : ''}
                    </p>
                    {poi.description && (
                      <SourceThenTranslation en={poi.description} ru={translatePoiText(poi.description)} />
                    )}
                    <div className="map-popup-actions">
                      {progressId && <ProgressCheckbox id={progressId} />}
                      {match && (
                        <Link
                          to={`/item/${match.id}`}
                          className="btn primary map-guide-link"
                          onClick={() => onNavigate?.()}
                        >
                          Карточка в справочнике
                        </Link>
                      )}
                    </div>
                  </Popup>
                </CircleMarker>
              );
            })}
        </MapContainer>
        {pois.length === 0 && !error && <div className="leonida-loading">Загрузка точек…</div>}
      </div>
    </div>
  );
}
