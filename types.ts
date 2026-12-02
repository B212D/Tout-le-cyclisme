export type TeamSeed = {
  abbr: string;
  slug: string;
  name: string;
  shortName: string;
  country: string;
  flag: string;
  founded: number;
  division: "WorldTeam" | "ProTeam";
  budgetM: number;
  budgetNote: string;
  bikes: string;
  manager: string;
  colors: [string, string, string];
  sponsors: { title: string[]; partner: string[]; technique: string[] };
  changes2027: string;
  identity: string;
  structure: { staff: number; vans: number; bus: string; budgetWatts?: string };
  worldRank: number;
  points: number;
  gcTitles: number;
  stageWinsTdf: number;
  monumentWins: number;
  history: { year: string; text: string }[];
  hallOfFame: { name: string; nat: string; years: string; why?: string; trophies?: string; note?: string }[];
  legends: { name: string; nat: string; years: string; note?: string; why?: string }[];
  retiredNumbers: { number: number; who: string }[];
  accentBadge: string;
};

/** Encodage compact : les listes textuelles utilisent ">" et "|" comme séparateurs. */
export type RiderSeed = {
  slug: string;
  teamAbbr: string;
  name: string;
  nat: string;
  natCode: string;
  birthDate?: string;
  heightCm?: number;
  weightKg?: number;
  number?: number;
  role: string;
  status: "actif" | "ancien" | "legende";
  leader?: boolean;
  rating: number;
  attrs: string; // "mont,clm,punch,sprint,end,rec"
  palmares?: string; // "2024>Texte||2025>Texte"
  gt?: string; // "tour:2024>1er,2025>2e;;giro:...;;monuments:..."
  winsTotal?: number;
  wins2026?: number;
  uciPoints?: number;
  daysInMaillot?: number;
  transfer?: string; // "2027>from>to>note>statut"
  bio?: string;
  quote?: string;
  strengths?: string; // "a|b|c"
  goals2027?: string; // "a|b|c"
  sponsorsPerso?: string; // "a|b|c"
  careerTeams?: string; // "2019-2024 UAE Team Emirates|2025 → Visma"
  social?: string;
  accent?: string;
};
