"use client";

import { useCallback, useEffect, useState } from "react";

const KEY = "tdf27-visitor";

export function getVisitorId() {
  if (typeof window === "undefined") return "anon";
  let id = window.localStorage.getItem(KEY);
  if (!id) {
    id = Array.from({ length: 12 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
    window.localStorage.setItem(KEY, id);
  }
  return id;
}

export function useFavorites() {
  const [slugs, setSlugs] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const r = await fetch(`/api/favorites?visitorId=${encodeURIComponent(getVisitorId())}`, { cache: "no-store" });
      const j = await r.json();
      setSlugs(Array.isArray(j.slugs) ? j.slugs : []);
    } catch {
      setSlugs([]);
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const toggle = useCallback(
    async (slug: string) => {
      const visitorId = getVisitorId();
      const on = slugs.includes(slug);
      setSlugs((s) => (on ? s.filter((x) => x !== slug) : [...s, slug]));
      try {
        await fetch("/api/favorites", {
          method: on ? "DELETE" : "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ visitorId, riderSlug: slug }),
        });
      } finally {
        window.dispatchEvent(new CustomEvent("favorites:changed"));
        refresh();
      }
    },
    [slugs, refresh],
  );

  return { slugs, toggle, ready, refresh };
}

export function FavoriteButton({ slug, compact }: { slug: string; compact?: boolean }) {
  const { slugs, toggle } = useFavorites();
  const on = slugs.includes(slug);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        void toggle(slug);
      }}
      aria-pressed={on}
      title={on ? "Retirer de la watchlist" : "Suivre ce coureur"}
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
        on ? "border-rouge/60 bg-rouge/18 text-[#ffd9dd]" : "border-white/15 bg-white/5 text-ivoire/70 hover:border-or/50 hover:text-or-2"
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8">
        <path d="M12 20.5 4.6 13.4a4.7 4.7 0 0 1 6.6-6.7l.8.8.8-.8a4.7 4.7 0 0 1 6.6 6.7Z" />
      </svg>
      {compact ? null : on ? "Suivi" : "Suivre"}
    </button>
  );
}
