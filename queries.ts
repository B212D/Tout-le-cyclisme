import { and, asc, desc, eq, ilike, or, sql } from "drizzle-orm";
import { db } from "./index";
import { cols, favorites, jerseys, predictions, quizQuestions, races, riders, teams } from "./schema";
import { ensureSeeded } from "./seed";

export type Attrs = {
  montagne: number;
  clm: number;
  punch: number;
  sprint: number;
  endurance: number;
  recuperation: number;
};
export type PalmaresEntry = { year: number | null; text: string };
export type GtEntry = { year: number | null; result: string };
export type RiderRow = typeof riders.$inferSelect;
export type TeamRow = typeof teams.$inferSelect;

export type Rider = RiderRow & { attrs: Attrs; palmares: PalmaresEntry[]; gt: Record<string, GtEntry[]> };
export type Team = TeamRow;

const asRider = (r: RiderRow): Rider =>
  ({
    ...r,
    attrs: (r.attrs ?? {}) as Attrs,
    palmares: (r.palmares ?? []) as PalmaresEntry[],
    gt: (r.gt ?? {}) as Record<string, GtEntry[]>,
  }) as Rider;

export async function listTeams(): Promise<Team[]> {
  await ensureSeeded();
  const rows = await db.select().from(teams).orderBy(asc(teams.worldRank));
  return rows as Team[];
}

export async function getTeam(slug: string) {
  await ensureSeeded();
  const [team] = (await db.select().from(teams).where(eq(teams.slug, slug)).limit(1)) as Team[];
  if (!team) return null;
  const roster = (await db.select().from(riders).where(eq(riders.teamId, team.id)).orderBy(desc(riders.rating))) as RiderRow[];
  return { team, roster: roster.map(asRider) };
}

export type RiderFilter = { q?: string; team?: string; role?: string; status?: string };

export async function listRiders(f: RiderFilter = {}): Promise<Rider[]> {
  await ensureSeeded();
  const where = [
    f.team ? eq(riders.teamAbbr, f.team) : undefined,
    f.status ? eq(riders.status, f.status) : undefined,
    f.role ? ilike(riders.role, `%${f.role}%`) : undefined,
    f.q
      ? or(ilike(riders.name, `%${f.q}%`), ilike(riders.nat, `%${f.q}%`), ilike(riders.teamAbbr, `%${f.q}%`))
      : undefined,
  ].filter(Boolean);
  const query = db.select().from(riders).where(where.length ? and(...where) : undefined).orderBy(desc(riders.rating));
  const rows = (await query) as RiderRow[];
  return rows.map(asRider);
}

export async function getRider(slug: string) {
  await ensureSeeded();
  const [r] = (await db.select().from(riders).where(eq(riders.slug, slug)).limit(1)) as RiderRow[];
  if (!r) return null;
  const [team] = (await db.select().from(teams).where(eq(teams.id, r.teamId)).limit(1)) as Team[];
  const mates = ((await db
    .select()
    .from(riders)
    .where(and(eq(riders.teamId, r.teamId), sql`${riders.slug} <> ${r.slug}`))
    .orderBy(desc(riders.rating))
    .limit(8)) as RiderRow[]).map(asRider);
  return { rider: asRider(r), team, mates };
}

export async function listRaces(family?: string) {
  await ensureSeeded();
  const rows = await db
    .select()
    .from(races)
    .where(family ? eq(races.family, family) : undefined)
    .orderBy(asc(races.order2027));
  return rows;
}

export async function getRace(slug: string) {
  await ensureSeeded();
  const [race] = await db.select().from(races).where(eq(races.slug, slug)).limit(1);
  if (!race) return null;
  const slugs = (race.cols ?? []) as string[];
  const ascents = slugs.length
    ? ((await db.select().from(cols).where(sql`${cols.slug} IN (${sql.join(slugs.map((s) => sql`${s}`), sql`, `)})`)) as (typeof cols.$inferSelect)[])
    : [];
  return { race, ascents };
}

export async function listCols() {
  await ensureSeeded();
  return db.select().from(cols).orderBy(desc(cols.hardness));
}

export async function listJerseys() {
  await ensureSeeded();
  return db.select().from(jerseys).orderBy(asc(jerseys.id));
}

export async function listQuiz() {
  await ensureSeeded();
  return db.select().from(quizQuestions).orderBy(asc(quizQuestions.id));
}

export async function dashboard() {
  await ensureSeeded();
  const [t] = await db.select({ c: sql<number>`count(*)::int` }).from(teams);
  const [r] = await db.select({ c: sql<number>`count(*)::int` }).from(riders);
  const [rc] = await db.select({ c: sql<number>`count(*)::int` }).from(races);
  const [cc] = await db.select({ c: sql<number>`count(*)::int` }).from(cols);
  const top = ((await db.select().from(riders).where(eq(riders.status, "actif")).orderBy(desc(riders.rating)).limit(10)) as RiderRow[]).map(asRider);
  const budgets = await db
    .select({ abbr: teams.abbr, name: teams.shortName, budgetM: teams.budgetM, colors: teams.colors, slug: teams.slug })
    .from(teams)
    .orderBy(desc(teams.budgetM))
    .limit(8);
  return { counts: { teams: t?.c ?? 0, riders: r?.c ?? 0, races: rc?.c ?? 0, cols: cc?.c ?? 0 }, top, budgets };
}

export async function listFavorites(visitorId: string) {
  await ensureSeeded();
  if (!visitorId) return [];
  const rows = await db.select().from(favorites).where(eq(favorites.visitorId, visitorId)).orderBy(desc(favorites.createdAt));
  const slugs = rows.map((r) => r.riderSlug);
  if (!slugs.length) return [];
  const list = ((await db
    .select()
    .from(riders)
    .where(sql`${riders.slug} IN (${sql.join(slugs.map((s) => sql`${s}`), sql`, `)})}`)) as RiderRow[]).map(asRider);
  return slugs.map((s) => list.find((r) => r.slug === s)).filter(Boolean) as Rider[];
}

export async function getPrediction(visitorId: string, raceSlug: string) {
  await ensureSeeded();
  const [row] = await db.select().from(predictions).where(and(eq(predictions.visitorId, visitorId), eq(predictions.raceSlug, raceSlug))).limit(1);
  return row?.picks ?? null;
}
