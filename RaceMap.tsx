"use client";

import { useEffect, useRef, useState } from "react";

export type MapPoint = [number, number, string, string];

type LLike = typeof import("leaflet");

const STYLES = [
  {
    key: "france",
    label: "Plan IGN/OSM",
    url: "https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png",
    attribution: "© OpenStreetMap France · IGN data",
    maxZoom: 18,
  },
  {
    key: "topo",
    label: "Relief & courbes",
    url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
    attribution: "© OpenTopoMap (CC-BY-SA) · SRTM",
    maxZoom: 17,
  },
  {
    key: "sat",
    label: "Satellite",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution: "© Esri, Maxar, Earthstar Geographics",
    maxZoom: 18,
  },
] as const;

export function RaceMap({
  points,
  center,
  height = 460,
  profile,
}: {
  points: MapPoint[];
  center?: [number, number, number];
  height?: number;
  profile?: string;
}) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef<{ L?: LLike; map?: import("leaflet").Map; tile?: import("leaflet").TileLayer }>({});
  const [style, setStyle] = useState<(typeof STYLES)[number]["key"]>("france");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      const L = (await import("leaflet")).default as unknown as LLike;
      if (!alive || !hostRef.current) return;
      const [lat, lng, zoom] = center ?? [points[0]?.[0] ?? 46.5, points[0]?.[1] ?? 6, 6];
      const map = L.map(hostRef.current, { scrollWheelZoom: false, zoomControl: true, attributionControl: true }).setView([lat, lng], zoom);
      stateRef.current = { L, map };
      const first = L.tileLayer(STYLES[0].url, { maxZoom: STYLES[0].maxZoom, subdomains: "abc", attribution: STYLES[0].attribution });
      first.addTo(map);
      stateRef.current.tile = first;

      const pts: [number, number][] = points.map((p) => [p[0], p[1]]);
      // tracé : gaine sombre + ruban doré + pointillés de relief
      L.polyline(pts, { color: "#07080b", weight: 11, opacity: 0.8, lineJoin: "round" }).addTo(map);
      L.polyline(pts, { color: "#d9b65a", weight: 4.5, opacity: 0.98, lineJoin: "round" }).addTo(map);
      L.polyline(pts, { color: "#fff3cd", weight: 1.4, opacity: 0.9, dashArray: "2 10", lineCap: "round" }).addTo(map);

      points.forEach((p, i) => {
        const [, , label, kind] = p;
        const glyph = kind === "start" ? "●" : kind === "finish" ? "◈" : kind === "col" ? "▲" : String(i + 1);
        L.marker([p[0], p[1]], {
          icon: L.divIcon({ className: "", html: `<div class="route-marker ${kind}">${glyph}</div>`, iconSize: [22, 22], iconAnchor: [11, 11] }),
        })
          .addTo(map)
          .bindPopup(`<strong>${label}</strong><br/><span style="opacity:.7">${kindLabel(kind)}</span>`);
      });

      if (pts.length) map.fitBounds(L.latLngBounds(pts).pad(0.24));
      setReady(true);
    })();
    return () => {
      alive = false;
      stateRef.current.map?.remove();
      stateRef.current = {};
    };
  }, [points, center]);

  useEffect(() => {
    const { L, map } = stateRef.current;
    if (!L || !map) return;
    const cfg = STYLES.find((s) => s.key === style)!;
    if (stateRef.current.tile) map.removeLayer(stateRef.current.tile);
    const tile = L.tileLayer(cfg.url, { maxZoom: cfg.maxZoom, subdomains: "abc", attribution: cfg.attribution });
    tile.addTo(map);
    stateRef.current.tile = tile;
  }, [style, ready]);

  return (
    <div className="map-shell relative" style={{ height }}>
      <div ref={hostRef} className="h-full w-full" />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[500] flex flex-wrap items-start justify-between gap-2 p-3">
        <div className="pointer-events-auto flex flex-wrap gap-1.5">
          {STYLES.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setStyle(s.key)}
              className={`rounded-full border px-2.5 py-1 text-[10.5px] font-semibold tracking-wide backdrop-blur transition ${
                style === s.key ? "border-or/70 bg-or/25 text-or-2" : "border-white/15 bg-black/55 text-ivoire/70 hover:text-or-2"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        {profile ? (
          <div className="pointer-events-auto rounded-xl border border-or/25 bg-black/60 px-3 py-2 text-[10.5px] leading-relaxed text-ivoire/75 backdrop-blur">
            {profile}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function kindLabel(kind: string) {
  return kind === "start" ? "Départ" : kind === "finish" ? "Arrivée" : kind === "col" ? "Ascension répertoriée" : "Ville-étape";
}
