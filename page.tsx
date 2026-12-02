import Link from "next/link";
import { dashboard, listCols, listRaces, listTeams } from "@/db/queries";
import { Chip, HeroPhoto, Meter, SectionTitle, StatBox, TeamCrest } from "@/components/crest";

export const dynamic = "force-dynamic";

const famLabel: Record<string, string> = {
  grandtour: "Grands Tours",
  monument: "Les 5 Monuments",
  preparation: "Préparatoires WorldTour",
  classique: "Classiques & Ardennaises",
  mondiaux: "Championnats du Monde",
  etrangere: "Courses internationales",
};

export default async function Home() {
  const [{ counts, top, budgets }, teams, races, cols] = await Promise.all([dashboard(), listTeams(), listRaces(), listCols()]);
  const tdf = races.find((r) => r.slug === "tour-de-france-2027");
  const favorites = (tdf?.favorites ?? []) as { name: string; team: string; odds: string; why: string }[];
  const calendar = races.filter((r) => r.order2027 && (r.family === "grandtour" || r.family === "monument" || r.family === "mondiaux")).slice(0, 12);
  const maxBudget = Math.max(...teams.map((t) => t.budgetM), 1);
  const hardest = (cols as { name: string; hardness: number; altitude: number; avgSlope: number; country: string; slug: string }[]).slice(0, 6);

  return (
    <div className="space-y-16">
      {/* ---------------------------------------------------------------- HERO */}
      <section className="card relative overflow-hidden">
        <div className="absolute inset-0">
          <HeroPhoto seed="tour-de-france-2027-hero" alt="Peloton dans une ascentée alpine" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-carbone via-carbone/85 to-carbone/25" />
          <div className="tape absolute inset-x-0 bottom-0 h-[6px] opacity-80" />
        </div>
        <div className="relative grid gap-8 p-7 sm:p-11 lg:grid-cols-[1.15fr_.85fr]">
          <div className="rise">
            <p className="kicker mb-4">Saison 2027 · UCI WorldTour · Données vérifiées 2026/2027</p>
            <h1 className="font-display glow-text text-[38px] leading-[1.02] text-ivoire sm:text-[62px]">
              Le Peloton <span className="text-or-2">2027</span>
              <br />
              <span className="text-[26px] text-ivoire/75 sm:text-[38px]">22 équipes · {counts.riders} coureurs · une encyclopédie</span>
            </h1>
            <p className="mt-5 max-w-2xl text-[13.5px] leading-relaxed text-ivoire/70">
              Tour de France (Grand Départ d'Édimbourg), Giro (Zoncolan, Mortirolo-Gavia), La Vuelta (Compostelle), Türkiye, les cinq
              Monuments, les Mondiaux de Sallanches : fiches équipes à quatre onglets, fiches coureurs avec notes sur 100, palmarès,
              transferts, comparateur, simulateur de podium, cols mythiques et cartes interactives.
            </p>
            <div className="mt-7 flex flex-wrap gap-2.5">
              <Link href="/equipes" className="btn btn-solid">
                Les 22 équipes
              </Link>
              <Link href="/coureurs" className="btn">
                Tout le peloton
              </Link>
              <Link href="/courses/tour-de-france-2027" className="btn">
                Parcours du Tour 2027
              </Link>
              <Link href="/comparateur" className="btn">
                Duel de champions
              </Link>
            </div>
            <div className="mt-7 flex flex-wrap gap-2">
              <Chip tone="or">{counts.teams} équipes</Chip>
              <Chip tone="or">{counts.races} courses 2027</Chip>
              <Chip tone="or">{counts.cols} ascensions répertoriées</Chip>
              <Chip tone="neutre">Palmarès à jour fin 2026</Chip>
            </div>
          </div>

          <div className="card-flat p-5">
            <p className="kicker mb-3">Favoris du Tour 2027</p>
            <div className="space-y-2.5">
              {favorites.slice(0, 5).map((f, i) => (
                <div key={f.name} className="flex items-center gap-3 rounded-xl border hair bg-black/25 px-3 py-2.5">
                  <span className="font-display tnum grid h-7 w-7 place-items-center rounded-lg bg-or/20 text-[13px] text-or-2">{i + 1}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13.5px] font-semibold text-ivoire">{f.name}</p>
                    <p className="truncate text-[11px] text-ivoire/55">{f.team}</p>
                  </div>
                  <span className="tnum rounded-full border border-or/40 bg-or/10 px-2 py-0.5 text-[11px] font-bold text-or-2">{f.odds}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[10.5px] leading-relaxed text-ivoire/45">
              Cotes indicatives de la plateforme · composez votre propre podium dans le{" "}
              <Link href="/simulateur" className="text-or-2 underline decoration-or/40">
                simulateur
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- FIABILITÉ DES DONNÉES */}
      <section className="card p-6 sm:p-7">
        <div className="flex flex-wrap items-start gap-6">
          <div className="min-w-[240px] flex-1">
            <p className="kicker mb-2">Méthode & fiabilité</p>
            <h3 className="font-display text-[22px] text-ivoire">Ce qui est vérifié, ce qui est projeté</h3>
          </div>
          <div className="grid flex-[1.6] gap-3 text-[12.5px] leading-relaxed text-ivoire/70 sm:grid-cols-3">
            {[
              ["Historique & palmarès", "Résultats de course, classements finals, maillots et records jusqu'à la fin de saison 2026 : sources presse spécialisée et registres publics."],
              ["Effectifs & transferts 2027", "Listes de référence 14SD006 (licences UCI 2027, communiqués d'équipes). Chaque transfert affiche son statut : confirmé ou annoncé."],
              ["Budgets & sponsors", "Estimations issues de la presse spécialisée et des rapports annuels des structures : le WorldTour ne publie pas de compte officiel."],
            ].map(([t, d]) => (
              <div key={t} className="card-flat p-4">
                <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-or-2">{t}</p>
                {d}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- CHIFFRES CLÉS */}
      <section>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StatBox label="Équipes" value={counts.teams} hint="18 WorldTeams + 4 ProTeams invitées" />
          <StatBox label="Coureurs fichés" value={counts.riders} hint="Effectifs 2027 + anciens & légendes" />
          <StatBox label="Courses 2027" value={counts.races} hint="Grands Tours, Monuments, préparatoires" />
          <StatBox label="Ascensions" value={counts.cols} hint="Altitudes, pentes, records, anecdotes" />
        </div>
      </section>

      {/* ------------------------------------------------------------- LE TOP 10 */}
      <section>
        <SectionTitle
          kicker="Classement des notes"
          title="Le Top 10 du peloton 2027"
          sub="Note globale sur 100 établie sur six critères : montagne, contre-la-montre, punch, sprint, endurance, récupération."
          right={
            <Link href="/coureurs" className="btn">
              Tout le peloton
            </Link>
          }
        />
        <div className="card divide-y divide-white/5">
          {top.map((r, i) => (
            <Link key={r.slug} href={`/coureurs/${r.slug}`} className="hover-lift flex items-center gap-4 px-4 py-3.5">
              <span className="tnum font-display w-7 text-[15px] text-or/70">{String(i + 1).padStart(2, "0")}</span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14.5px] font-semibold text-ivoire">
                  {r.name} <span className="ml-1 text-[11px] font-normal text-ivoire/45">{r.nat}</span>
                </p>
                <p className="truncate text-[11px] uppercase tracking-[0.14em] text-ivoire/45">
                  {r.teamAbbr} · {r.role}
                </p>
              </div>
              <div className="hidden w-40 gap-1.5 sm:flex">
                <Meter label="Mont" value={r.attrs.montagne} />
              </div>
              <div className="hidden w-40 gap-1.5 md:flex">
                <Meter label="CLM" value={r.attrs.clm} />
              </div>
              <span className="font-display tnum w-10 text-right text-[19px] text-or-2">{r.rating}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------ LE PELOTON */}
      <section>
        <SectionTitle
          kicker="WorldTour & ProTeams"
          title="Les 22 formations du Tour de France 2027"
          sub="Identité, vélos, sponsors, budget, historique, hall of fame : chaque structure a sa fiche complète."
          right={
            <Link href="/equipes" className="btn">
              Fiches équipes
            </Link>
          }
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {teams.map((t) => {
            const colors = t.colors as [string, string, string];
            return (
              <Link key={t.slug} href={`/equipes/${t.slug}`} className="card hover-lift flex items-center gap-3.5 p-4">
                <TeamCrest colors={colors} abbr={t.abbr} badge={t.accentBadge} size={54} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-bold text-ivoire">{t.shortName}</p>
                  <p className="truncate text-[11px] text-ivoire/50">
                    {t.flag} {t.country} · {t.division} · {t.founded}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="meter flex-1">
                      <span style={{ width: `${Math.round((t.budgetM / maxBudget) * 100)}%` }} />
                    </div>
                    <span className="tnum text-[11px] font-bold text-or-2">{t.budgetM} M€</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* --------------------------------------------------------------- CALENDRIER */}
      <section>
        <SectionTitle kicker="Calendrier 2027" title="Les grandes dates" sub="De l'ouverture australienne à la finale chinoise, en passant par le Tour, le Giro, La Vuelta et les Mondiaux à domicile." right={<Link href="/courses" className="btn">Toutes les courses</Link>} />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {calendar.map((r) => (
            <Link key={r.slug} href={`/courses/${r.slug}`} className="card hover-lift p-4">
              <div className="flex items-center justify-between">
                <span className="text-[20px]">{r.flag}</span>
                <Chip tone="or">{famLabel[r.family] ?? r.family}</Chip>
              </div>
              <p className="font-display mt-2 text-[17px] leading-snug text-ivoire">{r.name}</p>
              <p className="mt-1 text-[11.5px] text-ivoire/55">{r.dates}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {r.distanceKm ? <span className="chip">{r.distanceKm} km</span> : null}
                {r.stages ? <span className="chip">{r.stages} étapes</span> : null}
                {r.elevationM ? <span className="chip">{r.elevationM.toLocaleString("fr-FR")} m D+</span> : null}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* --------------------------------------------------------------- COLS + DIVERS */}
      <section className="grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
        <div className="card p-6">
          <p className="kicker mb-2">Les monstres sacrés</p>
          <h3 className="font-display text-[24px] text-ivoire">Les ascensions les plus dures</h3>
          <div className="mt-4 space-y-2.5">
            {hardest.map((c) => (
              <div key={c.slug} className="flex items-center gap-3 rounded-xl border hair bg-black/25 px-3 py-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-rouge/18 text-[13px]">▲</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13.5px] font-semibold text-ivoire">{c.name}</p>
                  <p className="text-[11px] text-ivoire/50">
                    {c.altitude.toLocaleString("fr-FR")} m · {(c.avgSlope / 10).toFixed(1).replace(".", ",")} % · {c.country}
                  </p>
                </div>
                <span className="font-display tnum text-[16px] text-or-2">{c.hardness}</span>
              </div>
            ))}
          </div>
          <Link href="/cols" className="btn mt-4">
            Explorer les cols & pavés
          </Link>
        </div>

        <div className="grid gap-4">
          <Link href="/maillots" className="card hover-lift p-6">
            <p className="kicker mb-2">Jaune · Vert · Pois · Blanc · Rose · Rouge</p>
            <h3 className="font-display text-[22px] text-ivoire">Les maillots & leurs records absolus</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {["#FFD200", "#00A651", "#E4007C", "#C8102E", "#0057B7", "#F5F5F5"].map((c) => (
                <span key={c} className="h-8 w-8 rounded-full border border-white/20" style={{ background: c }} />
              ))}
            </div>
          </Link>
          <div className="grid gap-4 sm:grid-cols-2">
            <Link href="/quiz" className="card hover-lift p-5">
              <span className="text-[22px]">❓</span>
              <p className="font-display mt-2 text-[18px] text-ivoire">Quiz 2026/2027</p>
              <p className="mt-1 text-[12px] text-ivoire/60">16 questions sur le Tour, les Monuments, les transferts et les cols.</p>
            </Link>
            <Link href="/favoris" className="card hover-lift p-5">
              <span className="text-[22px]">♥</span>
              <p className="font-display mt-2 text-[18px] text-ivoire">Watchlist</p>
              <p className="mt-1 text-[12px] text-ivoire/60">Suivez vos coureurs et retrouvez leurs fiches en un clic.</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
