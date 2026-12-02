import { sql } from "drizzle-orm";
import { db } from "./index";
import { cols, jerseys, quizQuestions, races, riders, teams } from "./schema";
import { TEAMS_1 } from "./data/teams1";
import { TEAMS_2 } from "./data/teams2";
import { RIDERS_1 } from "./data/riders1";
import { RIDERS_2 } from "./data/riders2";
import { RACES } from "./data/races1";
import { RACES_2 } from "./data/races2";
import { COLS, JERSEYS, QUIZ } from "./data/extras";
import type { RiderSeed, TeamSeed } from "./data/types";
import type { RaceSeed } from "./data/races1";

export const ALL_TEAMS: TeamSeed[] = [...TEAMS_1, ...TEAMS_2];
export const ALL_RIDERS: RiderSeed[] = [...RIDERS_1, ...RIDERS_2];
export const ALL_RACES: RaceSeed[] = [...RACES, ...RACES_2];

const REF_DATE = new Date("2027-07-01T00:00:00Z");

function age(birth?: string) {
  if (!birth) return null;
  const b = new Date(birth);
  if (Number.isNaN(b.getTime())) return null;
  let a = REF_DATE.getUTCFullYear() - b.getUTCFullYear();
  const m = REF_DATE.getUTCMonth() - b.getUTCMonth();
  if (m < 0 || (m === 0 && REF_DATE.getUTCDate() < b.getUTCDate())) a -= 1;
  return a;
}

function attrs(raw?: string) {
  const n = (raw ?? "").split(",").map((v) => Number(v.trim()) || 0);
  while (n.length < 6) n.push(50);
  return { montagne: n[0], clm: n[1], punch: n[2], sprint: n[3], endurance: n[4], recuperation: n[5] };
}

function palmares(raw?: string) {
  return (raw ?? "")
    .split("||")
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk) => {
      const i = chunk.indexOf(">");
      const year = i > 0 ? Number(chunk.slice(0, i).replace(/[^0-9]/g, "")) : null;
      const text = i > 0 ? chunk.slice(i + 1).trim() : chunk;
      return { year: Number.isFinite(year) ? year : null, text };
    })
    .filter((e) => e.text.length > 1);
}

function gt(raw?: string) {
  const out: Record<string, { year: number | null; result: string }[]> = {
    tour: [],
    giro: [],
    vuelta: [],
    monuments: [],
    mondiaux: [],
    jeux: [],
  };
  for (const section of (raw ?? "").split(";").map((s) => s.trim()).filter(Boolean)) {
    const i = section.indexOf(":");
    if (i < 0) continue;
    const key = section.slice(0, i).trim();
    if (!out[key]) out[key] = [];
    const entries = section
      .slice(i + 1)
      .split(",")
      .map((e) => e.trim())
      .filter(Boolean)
      .map((e) => {
        const j = e.indexOf(">");
        if (j < 0) return { year: null as number | null, result: e };
        const y = Number(e.slice(0, j).replace(/[^0-9]/g, ""));
        return { year: Number.isFinite(y) ? y : null, result: e.slice(j + 1).trim() };
      });
    out[key] = entries;
  }
  return out;
}

function list(raw?: string) {
  return (raw ?? "")
    .split("|")
    .map((v) => v.trim())
    .filter((v) => v.length > 1);
}

function transfer(raw?: string) {
  if (!raw) return null;
  const [year, from, to, note, statut] = raw.split(">");
  return { year, from, to, note, statut: statut ?? "Confirmé (liste de référence 2027)" };
}

export type SeedReport = { teams: number; riders: number; races: number; cols: number; jerseys: number; quiz: number };

/** Insère le référentiel 2027 la première fois que la base est vide. */
export async function seedDatabase(): Promise<SeedReport> {
  const teamColor = new Map<string, [string, string, string]>();
  const teamRows = ALL_TEAMS.map((t) => {
    teamColor.set(t.abbr, t.colors);
    return {
      abbr: t.abbr,
      slug: t.slug,
      name: t.name,
      shortName: t.shortName,
      country: t.country,
      flag: t.flag,
      founded: t.founded,
      division: t.division,
      budgetM: t.budgetM,
      budgetNote: t.budgetNote,
      bikes: t.bikes,
      manager: t.manager,
      colors: t.colors,
      sponsors: t.sponsors,
      changes2027: t.changes2027,
      identity: t.identity,
      structure: t.structure,
      worldRank: t.worldRank,
      points: t.points,
      gcTitles: t.gcTitles,
      stageWinsTdf: t.stageWinsTdf,
      monumentWins: t.monumentWins,
      history: t.history,
      hallOfFame: t.hallOfFame,
      legends: t.legends,
      retiredNumbers: t.retiredNumbers,
      accentBadge: t.accentBadge,
    };
  });
  await db.insert(teams).values(teamRows);
  const insertedTeams = await db.select({ id: teams.id, abbr: teams.abbr }).from(teams);
  const idByAbbr = new Map(insertedTeams.map((t) => [t.abbr, t.id]));

  const riderRows = ALL_RIDERS.filter((r) => idByAbbr.has(r.teamAbbr)).map((r) => {
    const c = teamColor.get(r.teamAbbr) ?? ["#B30000", "#111", "#fff"];
    return {
      slug: r.slug,
      teamId: idByAbbr.get(r.teamAbbr)!,
      teamAbbr: r.teamAbbr,
      name: r.name,
      firstName: r.name.split(" ").slice(0, -1).join(" ") || r.name,
      lastName: r.name.split(" ").slice(-1)[0] ?? r.name,
      nat: r.nat,
      natCode: r.natCode,
      birthDate: r.birthDate ?? null,
      age: age(r.birthDate) ?? (r.status === "legende" ? null : 27),
      heightCm: r.heightCm ?? null,
      weightKg: r.weightKg ?? null,
      number: r.number ?? null,
      role: r.role,
      status: r.status,
      leader: r.leader ?? false,
      rating: r.rating,
      attrs: attrs(r.attrs),
      palmares: palmares(r.palmares),
      gt: gt(r.gt),
      winsTotal: r.winsTotal ?? 0,
      wins2026: r.wins2026 ?? 0,
      uciPoints: r.uciPoints ?? 0,
      daysInMaillot: r.daysInMaillot ?? 0,
      transfer: transfer(r.transfer),
      bio: r.bio ?? null,
      quote: r.quote ?? null,
      strengths: list(r.strengths),
      goals2027: list(r.goals2027),
      sponsorsPerso: list(r.sponsorsPerso),
      careerTeams: list(r.careerTeams),
      social: r.social ?? null,
      accent: r.accent ?? c[0],
    };
  });
  await db.insert(riders).values(riderRows);

  const raceRows = ALL_RACES.map((r, i) => ({
    slug: r.slug,
    name: r.name,
    nickname: r.nickname ?? null,
    edition: r.edition,
    family: r.family,
    country: r.country,
    flag: r.flag,
    dates: r.dates,
    startPlace: r.routePts?.find((p) => p[3] === "start")?.[2] ?? r.highlights[0] ?? null,
    finishPlace: r.routePts?.find((p) => p[3] === "finish")?.[2] ?? null,
    distanceKm: r.distanceKm ?? null,
    stages: r.stages ?? null,
    elevationM: r.elevationM ?? null,
    uciPoints: r.uciPoints ?? null,
    tvSpectators: r.tvSpectators ?? null,
    description: r.description,
    highlights: r.highlights,
    stageList: r.stageList ?? [],
    recentWinners: r.recentWinners ?? [],
    favorites: r.favorites ?? [],
    cols: r.cols ?? [],
    route: r.routePts ?? [],
    mapCenter: r.center ?? [46.5, 6, 6],
    terrain: r.terrain,
    palmaresNote: r.palmaresNote ?? null,
    order2027: i + 1,
  }));
  await db.insert(races).values(raceRows);

  await db.insert(cols).values(
    COLS.map((c) => ({
      slug: c.slug,
      name: c.name,
      massif: c.massif,
      country: c.country,
      altitude: c.altitude,
      lengthKm: c.lengthKm,
      avgSlope: c.avgSlopeX10,
      maxSlope: c.maxSlope,
      category: c.category,
      record: c.record,
      famous: c.famous,
      featuredIn: c.featuredIn,
      hardness: c.hardness,
      story: c.story,
    })),
  );

  await db.insert(jerseys).values(
    JERSEYS.map((j) => ({
      key: j.key,
      name: j.name,
      race: j.race,
      color: j.color,
      since: j.since,
      sponsor: j.sponsor,
      description: j.description,
      rules: j.rules,
      leaders2026: j.leaders2026,
      records: j.records,
    })),
  );

  await db.insert(quizQuestions).values(
    QUIZ.map((q) => ({
      category: q.category,
      difficulty: q.difficulty,
      question: q.question,
      options: q.options,
      answer: q.answer,
      explanation: q.explanation,
    })),
  );

  return {
    teams: teamRows.length,
    riders: riderRows.length,
    races: raceRows.length,
    cols: COLS.length,
    jerseys: JERSEYS.length,
    quiz: QUIZ.length,
  };
}

let memo: Promise<void> | null = null;

export function ensureSeeded() {
  memo ??= (async () => {
    const rows = await db.execute(sql`SELECT count(*)::int AS c FROM tdf_teams`);
    const c = Number(rows.rows?.[0]?.c ?? 0);
    if (c > 0) return;
    await seedDatabase();
  })().catch(() => {
    memo = null;
  });
  return memo;
}
