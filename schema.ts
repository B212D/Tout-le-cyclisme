import {
  boolean,
  index,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

/* ------------------------------------------------------------------ *
 *  14SD006 — Plateforme TOUR 2027 · schéma de données
 * ------------------------------------------------------------------ */

export type Attrs = {
  montagne: number;
  clm: number;
  punch: number;
  sprint: number;
  endurance: number;
  recuperation: number;
};

export type PalmaresEntry = { year: number; text: string; kind?: string };

export const teams = pgTable(
  "tdf_teams",
  {
    id: serial("id").primaryKey(),
    abbr: text("abbr").notNull(),
    slug: text("slug").notNull(),
    name: text("name").notNull(),
    shortName: text("short_name").notNull(),
    country: text("country").notNull(),
    flag: text("flag").notNull(),
    founded: integer("founded").notNull(),
    division: text("division").notNull(), // WorldTeam | ProTeam
    budgetM: integer("budget_m").notNull(), // millions d'€ (estimation)
    budgetNote: text("budget_note"),
    bikes: text("bikes"),
    manager: text("manager"),
    colors: jsonb("colors").notNull(), // [primaire, secondaire, accent]
    sponsors: jsonb("sponsors").notNull(), // {title:[], partner:[], technique:[]}
    changes2027: text("changes_2027"),
    identity: text("identity"),
    structure: jsonb("structure"), // {staff, vans, bus, wattEUR}
    worldRank: integer("world_rank"),
    points: integer("points"),
    gcTitles: integer("gc_titles").notNull().default(0),
    stageWinsTdf: integer("stage_wins_tdf").notNull().default(0),
    monumentWins: integer("monument_wins").notNull().default(0),
    history: jsonb("history").notNull(), // [{year, text}]
    hallOfFame: jsonb("hall_of_fame").notNull(), // [{name, nat, years, why, trophies}]
    legends: jsonb("legends").notNull(), // anciens coureurs [{name, nat, years, note}]
    retiredNumbers: jsonb("retired_numbers"),
    accentBadge: text("accent_badge"),
    createdAt: timestamp("created_at").defaultNow(),
  },
  (t) => [uniqueIndex("teams_slug_idx").on(t.slug), index("teams_abbr_idx").on(t.abbr)],
);

export const riders = pgTable(
  "tdf_riders",
  {
    id: serial("id").primaryKey(),
    slug: text("slug").notNull(),
    teamId: integer("team_id").notNull(),
    teamAbbr: text("team_abbr").notNull(),
    name: text("name").notNull(),
    firstName: text("first_name").notNull(),
    lastName: text("last_name").notNull(),
    nat: text("nat").notNull(),
    natCode: text("nat_code").notNull(),
    birthDate: text("birth_date"),
    age: integer("age"),
    heightCm: integer("height_cm"),
    weightKg: integer("weight_kg"),
    number: integer("number"),
    role: text("role").notNull(),
    status: text("status").notNull(), // actif | ancien | legende
    leader: boolean("leader").notNull().default(false),
    rating: integer("rating").notNull(),
    attrs: jsonb("attrs").notNull(), // Attrs
    palmares: jsonb("palmares").notNull(), // PalmaresEntry[]
    gt: jsonb("gt").notNull(), // {tour:[], giro:[], vuelta:[], monuments:[], mondiaux:[], autres:[]}
    winsTotal: integer("wins_total").notNull().default(0),
    wins2026: integer("wins_2026").notNull().default(0),
    uciPoints: integer("uci_points").notNull().default(0),
    daysInMaillot: integer("days_in_maillot").notNull().default(0),
    transfer: jsonb("transfer"), // {year, from, to, note, salaire}
    bio: text("bio"),
    quote: text("quote"),
    strengths: jsonb("strengths"), // string[]
    goals2027: jsonb("goals_2027"), // string[]
    sponsorsPerso: jsonb("sponsors_perso"), // string[]
    careerTeams: jsonb("career_teams"), // [{team, years}]
    social: text("social"),
    accent: text("accent"), // couleur d'accent pour l'avatar
    createdAt: timestamp("created_at").defaultNow(),
  },
  (r) => [uniqueIndex("riders_slug_idx").on(r.slug), index("riders_team_idx").on(r.teamId)],
);

export const races = pgTable(
  "tdf_races",
  {
    id: serial("id").primaryKey(),
    slug: text("slug").notNull(),
    name: text("name").notNull(),
    nickname: text("nickname"),
    edition: text("edition").notNull(),
    family: text("family").notNull(), // grandtour | monument | preparation | classique | mondiaux | etrangere
    country: text("country").notNull(),
    flag: text("flag").notNull(),
    dates: text("dates").notNull(),
    startPlace: text("start_place"),
    finishPlace: text("finish_place"),
    distanceKm: integer("distance_km"),
    stages: integer("stages"),
    elevationM: integer("elevation_m"),
    uciPoints: integer("uci_points"),
    tvSpectators: text("tv_spectators"),
    description: text("description"),
    highlights: jsonb("highlights"), // string[]
    stageList: jsonb("stage_list"), // [{n, name, km, type, cols}]
    recentWinners: jsonb("recent_winners"), // [{year, winner, team, note}]
    favorites: jsonb("favorites"), // [{slug, name, team, odds, why}]
    cols: jsonb("cols"), // string[]
    route: jsonb("route"), // [{lat,lng,label,kind}]
    mapCenter: jsonb("map_center"), // {lat,lng,zoom}
    terrain: text("terrain"),
    palmaresNote: text("palmares_note"),
    order2027: integer("order_2027"),
  },
  (r) => [uniqueIndex("races_slug_idx").on(r.slug), index("races_family_idx").on(r.family)],
);

export const cols = pgTable("tdf_cols", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull(),
  name: text("name").notNull(),
  massif: text("massif").notNull(),
  country: text("country").notNull(),
  altitude: integer("altitude").notNull(),
  lengthKm: integer("length_km").notNull(),
  avgSlope: integer("avg_slope_x10").notNull(), // pente moyenne ×10
  maxSlope: integer("max_slope").notNull(),
  category: text("category").notNull(),
  record: jsonb("record"), // {rider, time, year, avgSpeed}
  famous: jsonb("famous"), // [{year, who, story}]
  featuredIn: jsonb("featured_in"), // race slugs
  hardness: integer("hardness").notNull(), // /100
  story: text("story"),
});

export const jerseys = pgTable("tdf_jerseys", {
  id: serial("id").primaryKey(),
  key: text("key").notNull(),
  name: text("name").notNull(),
  race: text("race").notNull(),
  color: text("color").notNull(),
  since: integer("since").notNull(),
  sponsor: text("sponsor"),
  description: text("description"),
  rules: text("rules"),
  records: jsonb("records"), // [{label, value, detail}]
  leaders2026: text("leaders_2026"),
});

export const quizQuestions = pgTable("tdf_quiz", {
  id: serial("id").primaryKey(),
  category: text("category").notNull(),
  difficulty: text("difficulty").notNull(),
  question: text("question").notNull(),
  options: jsonb("options").notNull(),
  answer: integer("answer").notNull(),
  explanation: text("explanation").notNull(),
});

export const favorites = pgTable(
  "tdf_favorites",
  {
    id: serial("id").primaryKey(),
    visitorId: text("visitor_id").notNull(),
    riderSlug: text("rider_slug").notNull(),
    createdAt: timestamp("created_at").defaultNow(),
  },
  (f) => [uniqueIndex("fav_unique_idx").on(f.visitorId, f.riderSlug)],
);

export const predictions = pgTable(
  "tdf_predictions",
  {
    id: serial("id").primaryKey(),
    visitorId: text("visitor_id").notNull(),
    raceSlug: text("race_slug").notNull(),
    picks: jsonb("picks").notNull(), // {first, second, third, green, polka, white}
    createdAt: timestamp("created_at").defaultNow(),
  },
  (p) => [uniqueIndex("pred_unique_idx").on(p.visitorId, p.raceSlug)],
);
