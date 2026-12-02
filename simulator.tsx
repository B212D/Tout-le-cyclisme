"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { getVisitorId } from "@/components/favorite";
import { Chip, Monogram, photoUrl } from "@/components/crest";
import type { RiderLite } from "@/components/rider-card";

type Race = { slug: string; name: string; flag: string; dates: string; favorites: { name: string; team: string; why: string }[] };

const SEATS: { key: string; label: string; color: string; note: string }[] = [
  { key: "first", label: "Vainqueur", color: "#FFD200", note: "Maillot de leader à Paris / Milan / Madrid" },
  { key: "second", label: "2e", color: "#cfd3da", note: "Podium" },
  { key: "third", label: "3e", color: "#c98a4b", note: "Podium" },
  { key: "green", label: "Points", color: "#00A651", note: "Maillot vert / ciclamino / verde" },
  { key: "polka", label: "Montagne", color: "#E4002B", note: "Maillot à pois / azzurra / blanco pois" },
  { key: "white", label: "Jeune", color: "#F5F5F5", note: "Maillot blanc — moins de 26 ans" },
];

export function Simulator({ races }: { races: Race[] }) {
  const [riders, setRiders] = useState<RiderLite[]>([]);
  const [race, setRace] = useState(races[0]?.slug ?? "");
  const [picks, setPicks] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/riders")
      .then((r) => r.json())
      .then((j) => setRiders((j.riders ?? []) as RiderLite[]))
      .catch(() => setRiders([]));
  }, []);

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/predictions?visitorId=${encodeURIComponent(getVisitorId())}`, { cache: "no-store" });
      const j = await res.json();
      const all = j.predictions ?? {};
      if (all[race]) setPicks(all[race] as Record<string, string>);
      else setPicks({});
    } catch {
      /* ignore */
    }
  }, [race]);

  useEffect(() => {
    load();
  }, [load]);

  const current = races.find((r) => r.slug === race);
  const active = useMemo(() => riders.filter((r) => r.status === "actif" && r.rating >= 68), [riders]);
  const matchScore = useMemo(() => {
    if (!current?.favorites?.length) return null;
    const names = new Set(Object.values(picks).map((slug) => riders.find((r) => r.slug === slug)?.name));
    const hit = current.favorites.filter((f) => names.has(f.name)).length;
    return { hit, total: current.favorites.length, pct: Math.round((hit / Math.max(1, current.favorites.length)) * 100) };
  }, [current, picks, riders]);

  const save = async () => {
    setMsg(null);
    try {
      const res = await fetch("/api/predictions", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ visitorId: getVisitorId(), raceSlug: race, picks }),
      });
      if (!res.ok) throw new Error();
      setSaved(true);
      setMsg("Pronostic enregistré dans votre profil local.");
      setTimeout(() => setSaved(false), 2200);
    } catch {
      setMsg("Enregistrement impossible pour l'instant — votre sélection reste en mémoire pour cette session.");
    }
  };

  const riderOf = (slug?: string) => riders.find((r) => r.slug === slug);

  return (
    <div className="space-y-6">
      <section className="card p-5">
        <p className="kicker mb-3">Choisissez l'épreuve</p>
        <div className="flex flex-wrap gap-2">
          {races.map((r) => (
            <button
              key={r.slug}
              type="button"
              onClick={() => setRace(r.slug)}
              className={`rounded-xl border px-3.5 py-2 text-left transition ${
                race === r.slug ? "border-or/70 bg-or/12 text-or-2" : "border-white/12 bg-white/[0.03] text-ivoire/70 hover:border-or/40"
              }`}
            >
              <span className="block text-[13px] font-semibold">
                {r.flag} {r.name}
              </span>
              <span className="block text-[10.5px] opacity-70">{r.dates}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="grid gap-3 lg:grid-cols-2">
        {SEATS.map((s) => {
          const chosen = riderOf(picks[s.key]);
          return (
            <div key={s.key} className="card flex items-center gap-4 p-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-[11px] font-bold text-carbone" style={{ background: s.color }}>
                {s.key === "first" ? "1" : s.key === "second" ? "2" : s.key === "third" ? "3" : s.label[0]}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] uppercase tracking-[0.16em] text-ivoire/50">{s.label}</p>
                <select
                  value={picks[s.key] ?? ""}
                  onChange={(e) => setPicks((p) => ({ ...p, [s.key]: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-or/25 bg-black/45 px-2.5 py-2 text-[12.5px] text-ivoire outline-none focus:border-or/70"
                >
                  <option value="">— choisir un coureur —</option>
                  {active.map((r) => (
                    <option key={r.slug} value={r.slug}>
                      {r.name} · {r.team?.abbr ?? "—"} ({r.rating})
                    </option>
                  ))}
                </select>
                <p className="mt-1 text-[10.5px] text-ivoire/40">{s.note}</p>
              </div>
              <div className="w-[74px] shrink-0 text-center">
                {chosen ? (
                  <>
                    <Monogram name={chosen.name} color={chosen.team?.colors?.[0] ?? "#d9b65a"} size={46} photo={photoUrl(chosen.slug, 200)} />
                    <Link href={`/coureurs/${chosen.slug}`} className="mt-1 block truncate text-[10.5px] text-or-2 hover:underline">
                      fiche
                    </Link>
                  </>
                ) : (
                  <span className="text-[10.5px] text-ivoire/30">vide</span>
                )}
              </div>
            </div>
          );
        })}
      </section>

      <section className="card p-6">
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={save} className="btn btn-solid">
            {saved ? "✓ Enregistré" : "Enregistrer mon podium"}
          </button>
          <button type="button" onClick={() => setPicks({})} className="btn">
            Réinitialiser
          </button>
          {msg ? <span className="text-[12px] text-or/85">{msg}</span> : null}
          {matchScore ? (
            <span className="ml-auto flex items-center gap-2">
              <Chip tone="or">
                Accord avec les favoris 14SD006 : {matchScore.pct}% ({matchScore.hit}/{matchScore.total})
              </Chip>
            </span>
          ) : null}
        </div>

        <div className="mt-6 flex items-end justify-center gap-2 sm:gap-4">
          {[
            { key: "second", h: 132, w: "minmax(90px,1fr)" },
            { key: "first", h: 186, w: "minmax(110px,1.2fr)" },
            { key: "third", h: 104, w: "minmax(90px,1fr)" },
          ].map((step) => {
            const r = riderOf(picks[step.key]);
            const color = step.key === "first" ? "#FFD200" : step.key === "second" ? "#cfd3da" : "#c98a4b";
            return (
              <div key={step.key} className="flex flex-col items-center gap-2" style={{ width: step.w }}>
                <span className="text-center text-[12px] font-semibold text-ivoire/85">{r ? r.name : "—"}</span>
                <span className="text-center text-[10.5px] text-ivoire/45">{r ? r.team?.abbr : "à désigner"}</span>
                <div
                  className="w-full rounded-t-xl border border-or/25"
                  style={{
                    height: step.h,
                    background: `linear-gradient(180deg, ${color}33, rgba(10,11,15,.9))`,
                    boxShadow: `0 -12px 40px -22px ${color}`,
                  }}
                >
                  <p className="font-display pt-3 text-center text-[26px] text-or-2">{step.key === "first" ? "1" : step.key === "second" ? "2" : "3"}</p>
                </div>
              </div>
            );
          })}
        </div>

        {current?.favorites?.length ? (
          <div className="mt-7 border-t hair pt-5">
            <p className="kicker mb-3">Lecture 14SD006 pour {current.name}</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {current.favorites.map((f) => (
                <div key={f.name} className="flex items-start gap-3 rounded-xl border hair bg-black/25 p-3">
                  <span className="font-display text-[13px] text-or/70">›</span>
                  <span className="min-w-0">
                    <span className="block text-[13px] font-semibold text-ivoire">
                      {f.name} <span className="text-[11px] font-normal text-ivoire/45">· {f.team}</span>
                    </span>
                    <span className="block text-[11.5px] leading-snug text-ivoire/60">{f.why}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </section>
    </div>
  );
}
