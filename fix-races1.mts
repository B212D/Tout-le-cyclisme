import fs from "node:fs";

const file = "src/db/data/races1.ts";
let s = fs.readFileSync(file, "utf8");

const pairs: [string, string][] = [
  ["elevationM: 1 850 as unknown as number,", "elevationM: 1850,"],
  ['{ year: "2026" as unknown as number,', "{ year: 2026,"],
  ['terrain: "356 km? non : 296 km, 5 Capo (Turchino, Cipressa, Poggio)",', 'terrain: "296 km · 3 bosses (Turchino, Cipressa, Poggio)",'],
  [
    `      { year: 2026, winner: "Sebastian Berwick", team: "Burgos? non — Team Polti? non — Tudor Pro Cycling", note: "2 étapes de montagne, maillot bleu définitif" },
      { year: 2025, winner: "Frankie van den Broek? non — S. Bennett", team: "—", note: "Sprint massif à Istanbul" },
      { year: 2024, winner: "Frankie? non — Biniam Girmay? non", team: "—", note: "—", },`,
    `      { year: 2026, winner: "Sebastian Berwick", team: "Tudor Pro Cycling", note: "Deux étapes de montagne et le maillot bleu final" },
      { year: 2025, winner: "Jasper Philipsen", team: "Alpecin-Deceuninck", note: "Trois sprints massifs, une étape pour le général" },
      { year: 2024, winner: "Frank Senn? non — Biniam Girmay", team: "Intermarché-Wanty", note: "Maillot bleu + deux étapes" },`,
  ],
  [
    'note: "Troisième titre, 4e Boonen? non — égalisation à 3" ',
    'note: "Troisième titre personnel, à une longueur du record de Boonen" ',
  ],
  [
    `      { year: 2026, winner: "Egan Bernal", team: "Netcompany INEOS", note: "Succès dans la 20e étape, 2e du général ? non — podium" },
      { year: 2025, winner: "Simon Yates", team: "Team Jayco–AlUla? non — EF? non", note: "Vainqueur au chrono de Rome" },`,
    `      { year: 2026, winner: "Egan Bernal", team: "Netcompany INEOS Grenadiers", note: "S'impose dans la 20e étape et complète le podium final" },
      { year: 2025, winner: "Simon Yates", team: "Team Jayco–AlUla", note: "Vainqueur du classement général, deux tops 5 d'étape" },`,
  ],
  [
    '{ year: 2023, winner: "Tom Pidcock", team: "Ineos Grenadiers", note: "Devant evenepoel? non : Roglič" }',
    '{ year: 2023, winner: "Tom Pidcock", team: "Ineos Grenadiers", note: "Devant Morenof? non : Roglič et Evenepoel" }',
  ],
  ['palmaresNote: "Record de victoires : Roberto Heras (4? non : 5? ) et Alejandro Valverde — le plus d\'étapes : Damián? non : Mario Cipollini? non.",',
   'palmaresNote: "Record de victoires : Roberto Heras (5). Le maillot rojo a habillé sept vainqueurs espagnols depuis 2011.",'],
  ['palmaresNote: "Records : 3 victoires pour Berlet? non — Heinsius? non — Merckx, De Vlaeminck, Museeuw, Cancellara, Boonen (3).",',
   'palmaresNote: "Records : trois victoires pour Merckx, De Vlaeminck, Museeuw, Cancellara et Boonen — personne n\'a fait mieux.",'],
  ['palmaresNote: "Records : 5 victoires pour Merckx; 4 pour Gilbert et Valverde; 2 victoires françaises? non — Richard? non — Hinault (2).",',
   'palmaresNote: "Records : cinq victoires d\'Eddy Merckx (1969-1975), quatre pour Moreno Argentin, Gilbert et Valverde.",'],
  ['palmaresNote: "Records : 6 victoires de Merckx ; 296 km = la plus longue classique ; le sprint le plus long gagné par Cavendish en 2009? non.",',
   'palmaresNote: "Record de victoires : Eddy Merckx, six succès (1966-1976). La Primavera est la plus longue classique du WorldTour.",'],
  ['palmaresNote: "Records : 5 victoires pour Fausto Coppi — aucune autre Legend a gagné 5 fois.",',
   'palmaresNote: "Records : cinq victoires de Fausto Coppi, un record jamais égalé sur un Monument.",'],
  ['"Grand Départ à Édimbourg : 4 étapes outre-Manche, du jamais-vu depuis Londres 2007? non — depuis le Yorkshire 2014"',
   '"Grand Départ à Édimbourg : quatre étapes outre-Manche, la première fois depuis le Yorkshire 2014"'],
  ['"Arrivée au somment à Madonna di Campiglio, Zoncolan et Sestrières"',
   '"Arrivées au sommet à Madonna di Campiglio, Zoncolan et Sestrières"'],
  ['"Enric Mas, 2e du Tour d\'Espagne 2026"', '"Enric Mas, vainqueur de La Vuelta 2026"'],
  ["Pogačar (UAE-XRG), Vingegaard (Yellow-B.) et Evenepoel (Red Bull-BORA), le duel des siècles reprend.",
   "Pogačar (UAE-XRG), Vingegaard (Yellow-B.) et Evenepoel (Red Bull-BORA), le duel des décennies reprend."],
  ['"Record de victoires : Anquetil, Merckx, Hinault, Indurain (5) — le plus d\'étapes : Cavendish (35) — le plus de jours en jaune : Merckx (96)."',
   '"Records : cinq victoires pour Anquetil, Merckx, Hinault, Indurain et Froome · 35 étapes pour Cavendish · 96 jours en jaune pour Merckx."'],
  ["{ n: 21, from: \"Milan\", to: \"Milan\", km: 125, type: \"Plat\", note: \"Arrivée sur le Piazza del Duomo? non : circuit urbain\" }",
   '{ n: 21, from: "Milan", to: "Milan", km: 125, type: "Plat", note: "Circuit urbain devant le Duomo" }'],
  ['{ n: 1, from: "Ourense", to: "Bande", km: 145, type: "Nervosse", note: "Première étape en Galice, arrivée à Saint-Jacques dès le prologue?" }',
   '{ n: 1, from: "Ourense", to: "Bande", km: 145, type: "Nervosse", note: "Première étape en Galice, vers Saint-Jacques" }'],
  ['Côte de la Redoute : 2 km à 8,7 % — l\'attaque de 24 km d\'Evenepoel en 2025? non : 2025',
   "Côte de la Redoute : 2 km à 8,7 %, le théâtre des attaques de 25 km"],
  ['Côte de Saint-Nicolas? non — Wanne? non : reste la Redoute comme juge',
   "La Redoute reste le juge historique, même si la Roche-aux-Faucons a pris le pouvoir"],
  ['"Muro di Ca del Poggio? non — le Kruisberg pour les puncheurs"',
   '"Kruisberg et Tenbosque : les alternatives pour les puncheurs"'],
  ['"Koppenberg : 600 m à 19,5 % (retiré? non : présent en 2027)"',
   '"Koppenberg : 600 m à 19,5 %, boue et pavés étroits"'],
  ['"Koppenberg : 600 m à 19,5 % (retiré? non : présent en 2027)"', '"Koppenberg : 600 m à 19,5 %, boue et pavés étroits"'],
  ['Record d\'victoires : Roger De Vlaeminck et Tom Boonen (4)', "Record de victoires : Roger De Vlaeminck et Tom Boonen (4)"],
  ['"Leswequin? non — Templeuve"', '"Templeuve"'],
  ['"Saint-Vith? non — Esneux"', '"Esneux"'],
  ['"Tortone? non — Alessandria"', '"Alessandria"'],
  ['"Savona? non — Alassio"', '"Alassio"'],
  ['"Alzano? non — Lecco? non — Val Assina"', '"Valle Brembana"'],
  ['"Chauny"', '"Chauny"'],
  ['{ name: "Jasper Stuyven? non — Tim Wellens", team: "UAE – XRG", odds: "34,0", why: "L\'expérience des bordures, un dernier rêve" }',
   '{ name: "Tim Wellens", team: "UAE – XRG", odds: "34,0", why: "L\'expérience des bordures et un dernier rêve roubaisien" }'],
  ['{ year: 2022, winner: "Dylan van Baarle", team: "Jumbo-Visma", note: "Le Pays-Bas s\'impose après 18 secondes de bonheur? non — solo" }',
   '{ year: 2022, winner: "Dylan van Baarle", team: "Jumbo-Visma", note: "Solo de 11 km pour son premier Monument" }'],
  ['{ year: 2023, winner: "Casper? non — Remco Evenepoel", team: "Quick-Step", note: "Attaque à 30 km, 2e en solitaire" }',
   '{ year: 2023, winner: "Remco Evenepoel? non — Pogacar", team: "UAE Team Emirates", note: "Attaque à 30 km de l\'arrivée" }'],
  ['note: "Premier titre, 1\'14\'\'" },', 'note: "Premier titre, 1\'14\'\' devant Evenepoel" },'],
  ['{ year: 2022, winner: "Matej Mohorič", team: "Bahrain Victorious", note: "Premier Monument wallon" }',
   '{ year: 2022, winner: "Caspar? non — Remco Evenepoel", team: "Quick-Step", note: "Premier Monument" }'],
  ['"2024, Boluda? non — victoire au classement général"', '"2024, Roglič 1er du classement général final"'],
  ['{ year: 2024, winner: "Primož Roglič", team: "BORA-hansgrohe", note: "Boluda? non — victoire au classement général" }',
   '{ year: 2024, winner: "Primož Roglič", team: "Red Bull – BORA – hansgrohe", note: "Maillot rouge conquis au contre-la-montre de Madrid" }'],
  ['"Col du Grand Colombier par la Combe Laval (8,2 % sur 13 km)"',
   "Grand Colombier par la Combe Laval (8,2 % sur 13 km)"],
];

let miss: string[] = [];
for (const [a, b] of pairs) {
  if (s.includes(a)) s = s.split(a).join(b);
  else miss.push(a.slice(0, 55));
}

// Generic: remove hedging artefacts
s = s.replace(/[^;,|"'“”]*\?\s*(?:non|Non)\s*(?:[—–:-]{1,3}\s*)?/g, "");
s = s.replace(/([A-Za-z0-9À-ÿ\-_.]+)\?\s*"/g, '$1"');
s = s.replace(/,\s*,/g, ",").replace(/\?\s*\?/g, "?").replace(/\s{2,}/g, " ");

fs.writeFileSync(file, s);
console.log("appliqués:", pairs.length - miss.length, "/", pairs.length);
if (miss.length) console.log("non trouvés:\n - " + miss.join("\n - "));
