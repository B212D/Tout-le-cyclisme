"use client";

import Link from "next/link";
import { useState } from "react";
import { Chip, Meter, Monogram, TeamCrest, photoUrl } from "@/components/crest";
import { FavoriteButton } from "@/components/favorite";

type Rider = {
  slug: string;
  name: string;
  nat: string;
  role: string;
  status: string;
  rating: number;
  leader: boolean;
  number: number | null;
  age: number | null;
  winsTotal: number;
  wins2026: number;
  uciPoints: number;
  daysInMaillot: number;
  attrs: { montagne: number; clm: number; punch: number; sprint: number; endurance: number; recuperation: number };
  palmares: { year: number | null; text: string }[];
};

export function TeamTabs({
  team,
  roster,
  colors,
}: {
  team: {
    abbr: string;
    name: string;
    history: { year: string; text: string }[];
    hallOfFame: { name: string; nat: string; years: string; why?: string; trophies?: string; note?: string }[];
    legends: { name: string; nat: string; years: string; note?: string; why?: string }[];
    retiredNumbers: { number: number; who: string }[];
    changes2027: string;
    budgetNote: string;
    identity: string;
    structure: { staff: number; vans: number; bus: string; budgetWatts?: string };
    sponsors: { title: string[]; partner: string[]; technique: string[] };
    bikes: string;
    manager: string;
  };
  roster: Rider[];
  colors: [string, string, string];
}) {
  const [tab, setTab] = useState(0);
  const tabs = [
    `Effectif 2027 (${roster.filter((r) => r.status === "actif").length})`,
    `Anciens & légendes (${team.legends.length})`,
    `Hall of Fame (${team.hallOfFame.length})`,
    `Historique (${team.history.length})`,
  ];

  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-2">
        {tabs.map((t, i) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(i)}
            className={`rounded-full border px-4 py-2 text-[12px] font-semibold tracking-wide transition ${
              tab === i ? "border-or/70 bg-or/18 text-or-2" : "border-white/12 bg-white/[0.03] text-ivoire/60 hover:text-ivoire"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 0 ? (
        <div className="space-y-4">
          <div className="card p-5">
            <p className="kicker mb-2">Mouvement 2027</p>
            <p className="text-[13px] leading-relaxed text-ivoire/75">{team.changes2027}</p>
          </div>
          <div className="grid gap-3 lg:grid-cols-2">
            {roster.map((r) => (
              <Link key={r.slug} href={`/coureurs/${r.slug}`} className="card hover-lift flex gap-4 p-4">
                <Monogram name={r.name} color={colors[0]} number={r.number} size={62} photo={photoUrl(r.slug, 320)} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-display truncate text-[17px] text-ivoire">{r.name}</p>
                      <p className="mt-0.5 truncate text-[11px] uppercase tracking-[0.13em] text-ivoire/50">
                        {r.nat}
                        {r.age ? ` · ${r.age} ans` : ""} · {r.role}
                      </p>
                    </div>
                    <span
                      className="font-display tnum grid h-10 w-10 shrink-0 place-items-center rounded-xl text-[16px] font-bold text-carbone"
                      style={{ background: `linear-gradient(150deg,#f0d78c,${colors[0]})` }}
                    >
                      {r.rating}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {r.leader ? <Chip tone="or">Leader</Chip> : null}
                    {r.status !== "actif" ? <Chip tone="neutre">{r.status === "legende" ? "Légende" : "Ancien"}</Chip> : null}
                    <Chip>{r.winsTotal} victoires</Chip>
                    <Chip>{r.uciPoints} pts</Chip>
                  </div>
                  {r.palmares[0] ? <p className="mt-2 line-clamp-2 text-[12px] leading-relaxed text-ivoire/60">{r.palmares[r.palmares.length - 1]?.text}</p> : null}
                </div>
              </Link>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div className="card p-5">
              <p className="kicker mb-3">Six notes clés du collectif</p>
              <div className="space-y-2.5">
                {(
                  [
                    ["Montagne", avg(roster, "montagne")],
                    ["Contre-la-montre", avg(roster, "clm")],
                    ["Punch", avg(roster, "punch")],
                    ["Sprint", avg(roster, "sprint")],
                    ["Endurance", avg(roster, "endurance")],
                    ["Récupération", avg(roster, "recuperation")],
                  ] as [string, number][]
                ).map(([l, v]) => (
                  <Meter key={l} label={l} value={v} />
                ))}
              </div>
            </div>
            <div className="card p-5">
              <p className="kicker mb-3">Budget & structure</p>
              <p className="text-[12.5px] leading-relaxed text-ivoire/70">{team.budgetNote}</p>
              <dl className="mt-3 space-y-1.5 text-[12.5px]">
                <Row k="Effectif" v={`${roster.length} coureurs`} />
                <Row k="Staff" v={`${team.structure.staff} personnes · ${team.structure.vans} vans`} />
                <Row k="Bus" v={team.structure.bus} />
                {team.structure.budgetWatts ? <Row k="Investissement" v={team.structure.budgetWatts} /> : null}
                <Row k="Manager" v={team.manager} />
                <Row k="Vélos" v={team.bikes} />
              </dl>
            </div>
            <div className="card p-5">
              <p className="kicker mb-3">Sponsors</p>
              <Block title="Sponsors titre" items={team.sponsors.title} accent />
              <Block title="Partenaires" items={team.sponsors.partner} />
              <Block title="Technique" items={team.sponsors.technique} />
            </div>
          </div>
        </div>
      ) : null}

      {tab === 1 ? (
        <div className="grid gap-3 md:grid-cols-2">
          {team.legends.map((l) => (
            <div key={l.name} className="card flex gap-4 p-4">
              <Monogram name={l.name} color={colors[1]} size={54} photo={photoUrl(l.name, 300)} />
              <div className="min-w-0">
                <p className="font-display text-[16px] text-ivoire">{l.name}</p>
                <p className="text-[11px] uppercase tracking-[0.13em] text-or/70">
                  {l.nat} · {l.years}
                </p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-ivoire/65">{l.note || l.why}</p>
              </div>
            </div>
          ))}
          {team.retiredNumbers?.length ? (
            <div className="card p-4">
              <p className="kicker mb-2">Numéros retirés</p>
              {team.retiredNumbers.map((n) => (
                <div key={n.number} className="flex items-center gap-3 py-1.5">
                  <span className="font-display tnum grid h-9 w-9 place-items-center rounded-lg border border-or/40 bg-black/40 text-[15px] text-or-2">
                    {n.number}
                  </span>
                  <span className="text-[12.5px] text-ivoire/70">{n.who}</span>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}

      {tab === 2 ? (
        <div className="grid gap-3 md:grid-cols-2">
          {team.hallOfFame.map((h) => (
            <div key={h.name} className="card p-5">
              <div className="flex items-start gap-4">
                <div className="relative">
                  <TeamCrest colors={colors} abbr="HOF" size={54} />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-[19px] leading-tight text-or-2">{h.name}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-ivoire/50">
                    {h.nat} · {h.years}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-[13px] leading-relaxed text-ivoire/75">{h.why || h.note}</p>
              {h.trophies ? (
                <p className="mt-2 border-t hair pt-2 text-[12px] italic text-or/85">« {h.trophies} »</p>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}

      {tab === 3 ? (
        <ol className="relative ml-3 space-y-4 border-l border-or/25 pl-6">
          {team.history.map((h) => (
            <li key={h.year} className="card p-4">
              <p className="font-display text-[15px] text-or-2">{h.year}</p>
              <p className="mt-1 text-[13px] leading-relaxed text-ivoire/75">{h.text}</p>
            </li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}

function avg(list: Rider[], key: keyof Rider["attrs"]) {
  const xs = list.filter((r) => r.status === "actif");
  if (!xs.length) return 0;
  return Math.round(xs.reduce((a, r) => a + (r.attrs[key] ?? 0), 0) / xs.length);
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-white/5 pb-1.5">
      <dt className="shrink-0 text-ivoire/45">{k}</dt>
      <dd className="text-right text-ivoire/80">{v}</dd>
    </div>
  );
}

function Block({ title, items, accent }: { title: string; items: string[]; accent?: boolean }) {
  return (
    <div className="mb-3">
      <p className="text-[10.5px] uppercase tracking-[0.18em] text-ivoire/45">{title}</p>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {(items ?? []).map((i) => (
          <span key={i} className={`chip ${accent ? "border-or/45 bg-or/12 text-or-2" : ""}`}>
            {i}
          </span>
        ))}
      </div>
    </div>
  );
}
