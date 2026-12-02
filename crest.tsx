/* Écussons vectoriels, monogrammes coureurs, jauge, chips, visuels. */

const PHOTOS = [
  28810901, 38463220, 31457859, 17098879, 11155175, 39244966, 32917722, 36955801, 37926719, 37926845, 36938369, 14469938, 37926718,
  15289790, 37926857, 37926843,
];

export function hashCode(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

/** Visuel d'ambiance cycliste (photo libre de droits Pexels), déterministe par coureur/équipe. */
export function photoUrl(seed: string, w = 900) {
  const id = PHOTOS[hashCode(seed) % PHOTOS.length];
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
}

export function initials(name: string) {
  const clean = name.replace(/[^\p{L}\s'’-]/gu, "").trim();
  const parts = clean.split(/[\s-]+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1].slice(0, 1)).toUpperCase();
}

export function TeamCrest({
  colors,
  abbr,
  badge,
  size = 84,
}: {
  colors: [string, string, string];
  abbr: string;
  badge?: string | null;
  size?: number;
}) {
  const [a, b, c] = colors;
  const id = `${abbr}-${size}`;
  const light = c.toLowerCase() === "#ffffff" || c.toLowerCase() === "#f5f5f5" || c.toLowerCase() === "#fff";
  return (
    <svg width={size} height={size * 1.12} viewBox="0 0 100 112" role="img" aria-label={`Écusson ${abbr}`}>
      <defs>
        <linearGradient id={`g-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={a} />
          <stop offset="58%" stopColor={a} />
          <stop offset="58%" stopColor={b} />
          <stop offset="100%" stopColor={b} />
        </linearGradient>
        <linearGradient id={`sheen-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.34" />
          <stop offset="45%" stopColor="#ffffff" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.35" />
        </linearGradient>
        <clipPath id={`clip-${id}`}>
          <path d="M50 3 L95 17 V59 C95 85 73 100 50 108 C27 100 5 85 5 59 V17 Z" />
        </clipPath>
      </defs>
      <path d="M50 3 L95 17 V59 C95 85 73 100 50 108 C27 100 5 85 5 59 V17 Z" fill="#0a0b0f" />
      <g clipPath={`url(#clip-${id})`}>
        <rect x="0" y="0" width="100" height="112" fill={`url(#g-${id})`} />
        <rect x="0" y="0" width="100" height="112" fill={`url(#sheen-${id})`} />
        <g opacity="0.5" stroke={light ? "#0a0b0f" : "#ffffff"} strokeWidth="1.4">
          <line x1="-10" y1="92" x2="110" y2="26" />
          <line x1="-10" y1="104" x2="110" y2="38" />
        </g>
        <circle cx="26" cy="88" r="9" fill="none" stroke="#0a0b0f" strokeOpacity="0.35" strokeWidth="2" />
      </g>
      <path d="M50 3 L95 17 V59 C95 85 73 100 50 108 C27 100 5 85 5 59 V17 Z" fill="none" stroke="#d9b65a" strokeWidth="2.4" />
      <text
        x="50"
        y="52"
        textAnchor="middle"
        fontFamily="Playfair Display, serif"
        fontWeight="700"
        fontSize={abbr.length > 4 ? 20 : 26}
        fill="#fdfaf2"
        stroke="#0a0b0f"
        strokeOpacity="0.35"
        strokeWidth="0.6"
      >
        {abbr}
      </text>
      {badge ? (
        <text x="50" y="72" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="8.6" letterSpacing="0.12em" fill="#fdfaf2" fillOpacity="0.92">
          {String(badge).toUpperCase().slice(0, 14)}
        </text>
      ) : null}
    </svg>
  );
}

export function Monogram({
  name,
  color,
  number,
  size = 56,
  photo,
}: {
  name: string;
  color: string;
  number?: number | null;
  size?: number;
  photo?: string;
}) {
  return (
    <span
      className="relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(120% 120% at 20% 0%, ${color}, rgba(10,11,15,0.95))`,
        boxShadow: `0 0 0 1px rgba(217,182,90,.4), 0 10px 26px -14px ${color}`,
      }}
    >
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photo} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" loading="lazy" />
      ) : null}
      <span className="font-display relative" style={{ fontSize: size * 0.38, color: "#fdfaf2", letterSpacing: "-0.02em" }}>
        {initials(name)}
      </span>
      {number ? (
        <span
          className="absolute bottom-0 right-0 rounded-tl-md bg-ivoire px-1 text-[9px] font-bold leading-[12px] text-carbone"
          style={{ fontSize: Math.max(8, size * 0.16) }}
        >
          {number}
        </span>
      ) : null}
    </span>
  );
}

export function Meter({ label, value, accent }: { label: string; value: number; accent?: string }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between">
        <span className="text-[11px] uppercase tracking-[0.16em] text-ivoire/60">{label}</span>
        <span className="tnum font-display text-[15px] text-or-2">{v}</span>
      </div>
      <div className="meter">
        <span style={{ width: `${v}%`, background: accent ? `linear-gradient(90deg, ${accent}, #fff3cd)` : undefined }} />
      </div>
    </div>
  );
}

export function Chip({ children, tone }: { children: React.ReactNode; tone?: "or" | "rouge" | "vert" | "neutre" }) {
  const map = {
    or: "border-or/45 bg-or/12 text-or-2",
    rouge: "border-rouge/45 bg-rouge/12 text-rouge",
    vert: "border-vert/45 bg-vert/12 text-[#7ee2ab]",
    neutre: "border-white/12 bg-white/5 text-ivoire/75",
  } as const;
  return <span className={`chip ${map[tone ?? "neutre"]}`}>{children}</span>;
}

export function SectionTitle({ kicker, title, sub, right }: { kicker?: string; title: string; sub?: string; right?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        {kicker ? <p className="kicker mb-2">{kicker}</p> : null}
        <h2 className="font-display text-[26px] leading-tight text-ivoire sm:text-[34px]">{title}</h2>
        {sub ? <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-ivoire/60">{sub}</p> : null}
      </div>
      {right}
    </div>
  );
}

export function StatBox({ label, value, hint }: { label: string; value: string | number; hint?: string }) {
  return (
    <div className="card-flat px-4 py-3">
      <p className="text-[10px] uppercase tracking-[0.22em] text-ivoire/45">{label}</p>
      <p className="font-display tnum mt-1 text-[24px] text-or-2">{value}</p>
      {hint ? <p className="mt-1 text-[11px] text-ivoire/50">{hint}</p> : null}
    </div>
  );
}

export function HeroPhoto({ seed, alt, className }: { seed: string; alt: string; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={photoUrl(seed, 1200)} alt={alt} className={className} loading="lazy" />
  );
}
