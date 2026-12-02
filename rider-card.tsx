"use client";

import Link from "next/link";
import { FavoriteButton } from "@/components/favorite";
import { Monogram, photoUrl } from "@/components/crest";

export type RiderLite = {
  slug: string;
  name: string;
  nat: string;
  natCode: string;
  role: string;
  status: "actif" | "ancien" | "legende";
  rating: number;
  leader: boolean;
  number?: number | null;
  age?: number | null;
  winsTotal: number;
  wins2026: number;
  uciPoints: number;
  attrs: { montagne: number; clm: number; punch: number; sprint: number; endurance: number; recuperation: number };
  team: { abbr: string; name: string; slug: string; colors: [string, string, string]; division: string; flag: string } | null;
};

export function RiderCard({ r }: { r: RiderLite }) {
  const color = r.team?.colors?.[0] ?? "#d9b65a";
  return (
    <Link
      href={`/coureurs/${r.slug}`}
      className="card hover-lift group block p-4"
    >
      <div className="flex items-start gap-3">
        <Monogram name={r.name} color={color} number={r.number ?? null} size={54} photo={photoUrl(r.slug, 300)} />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="font-display truncate text-[17px] leading-tight text-ivoire group-hover:text-or-2">{r.name}</p>
              <p className="mt-0.5 truncate text-[11px] uppercase tracking-[0.14em] text-ivoire/50">
                {r.nat} · {r.role}
              </p>
            </div>
            <span
              className="font-display tnum grid h-11 w-11 shrink-0 place-items-center rounded-xl text-[17px] font-bold text-carbone"
              style={{ background: `linear-gradient(150deg,#f0d78c,${color})` }}
              title="Note globale /100"
            >
              {r.rating}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {r.team ? (
              <span className="chip" style={{ borderColor: `${color}66`, background: `${color}1f` }}>
                <span className="h-2 w-2 rounded-full" style={{ background: color }} />
                {r.team.abbr}
              </span>
            ) : null}
            {r.leader ? <span className="chip border-or/50 bg-or/15 text-or-2">Leader</span> : null}
            {r.status === "legende" ? <span className="chip border-white/20 bg-white/10 text-ivoire/80">Légende</span> : null}
            {r.status === "ancien" ? <span className="chip border-white/15 bg-white/5 text-ivoire/60">Ancien</span> : null}
            <span className="chip">{r.winsTotal} victoires</span>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            {(
              [
                ["Montagne", r.attrs.montagne],
                ["CLM", r.attrs.clm],
                ["Punch", r.attrs.punch],
              ] as [string, number][]
            ).map(([label, v]) => (
              <div key={label}>
                <p className="text-[9px] uppercase tracking-[0.14em] text-ivoire/45">
                  {label} · {v}
                </p>
                <div className="meter mt-1">
                  <span style={{ width: `${v}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between border-t hair pt-3">
        <span className="text-[10.5px] uppercase tracking-[0.18em] text-ivoire/45">UCI {r.uciPoints} pts</span>
        <FavoriteButton slug={r.slug} />
      </div>
    </Link>
  );
}
