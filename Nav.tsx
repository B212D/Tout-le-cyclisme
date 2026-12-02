"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getVisitorId } from "@/components/favorite";

const LINKS: [string, string][] = [
  ["/", "Accueil"],
  ["/equipes", "Équipes 2027"],
  ["/coureurs", "Coureurs"],
  ["/courses", "Courses 2027"],
  ["/cols", "Cols mythiques"],
  ["/maillots", "Maillots"],
  ["/comparateur", "Comparateur"],
  ["/simulateur", "Pronostics"],
  ["/quiz", "Quiz"],
  ["/favoris", "Watchlist"],
];

export function Nav() {
  const pathname = usePathname();
  const [favCount, setFavCount] = useState<number | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const r = await fetch(`/api/favorites?visitorId=${encodeURIComponent(getVisitorId())}`, { cache: "no-store" });
        const j = await r.json();
        if (alive) setFavCount(Array.isArray(j.favorites) ? j.favorites.length : 0);
      } catch {
        if (alive) setFavCount(0);
      }
    };
    load();
    const on = () => load();
    window.addEventListener("favorites:changed", on);
    return () => {
      alive = false;
      window.removeEventListener("favorites:changed", on);
    };
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b hair bg-carbone/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1280px] items-center gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="group flex items-center gap-3">
          <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-or-2 to-[#a8811f] text-carbone shadow-[0_10px_30px_-12px_rgba(217,182,90,.8)]">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              <circle cx="5.5" cy="17" r="3.6" />
              <circle cx="18.5" cy="17" r="3.6" />
              <path d="M5.5 17 10 7h4l4.5 10M9 7h6" />
            </svg>
          </span>
          <span className="leading-none">
            <span className="font-display block text-[17px] text-ivoire transition group-hover:text-or-2">TOUR 2027</span>
            <span className="block text-[9px] uppercase tracking-[0.34em] text-or/70">14SD006 · Le Peloton</span>
          </span>
        </Link>

        <nav className="ml-auto hidden items-center gap-1 lg:flex">
          {LINKS.map(([href, label]) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`rounded-full px-3 py-1.5 text-[12px] font-semibold tracking-wide transition ${
                  active ? "bg-or/15 text-or-2 ring-1 ring-or/40" : "text-ivoire/65 hover:bg-white/5 hover:text-ivoire"
                }`}
              >
                {label}
                {href === "/favoris" && favCount ? (
                  <span className="ml-1.5 rounded-full bg-rouge px-1.5 text-[10px] font-bold text-white">{favCount}</span>
                ) : null}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="ml-auto grid h-9 w-9 place-items-center rounded-lg border hair text-or-2 lg:hidden"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>

      {open ? (
        <div className="border-t hair bg-carbone-2/95 px-4 pb-4 lg:hidden">
          <div className="grid grid-cols-2 gap-2 pt-3">
            {LINKS.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="rounded-xl border hair bg-white/[0.03] px-3 py-2 text-[12px] font-semibold text-ivoire/80"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
