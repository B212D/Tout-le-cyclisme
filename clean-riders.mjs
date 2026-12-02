import fs from "node:fs";

const files = ["src/db/data/riders1.ts", "src/db/data/riders2.ts", "src/db/data/teams1.ts", "src/db/data/teams2.ts"];

// 1) Explicit renames / fixes (slug <-> name coherence, team codes)
const explicit = [
  ['"paul-seixas", "UAE"', '"paul-seixas", "UAD"'],
  ['"joseph-lappart? ", "RBB", "Joseph Lappartient", "France", "FRA", "2002-05-11", 176, 62, 68, "Grimpeur / équipier", "actif", false, 70,\n    "80,60,64,40,78,76", "2024>Vainqueur du Tour de l\'Avenir? non — 4e||2025>Vainqueur du Tour de Savoie Mont Blanc||2026>Top 5 sur le Tour de l\'Ain",\n    "", 2, 1, 430, 0]',
   '"jonas-koch", "RBB", "Jonas Koch", "Allemagne", "GER", "1994-11-14", 185, 72, 68, "Rouleur / équipier", "actif", false, 70,\n    "44,74,58,54,84,82", "2022>Vainqueur du chrono du Tour de Croatie||2024>Vainqueur d\'une étape du Tour d\'Autriche||2026>Ouvreur de référence sur les Classiques",\n    "", 3, 1, 380, 0]'],
  ['"cesare-benedetti", "RBB", "Cian Uijtdebroeks"', '"cian-uijtdebroeks", "RBB", "Cian Uijtdebroeks"'],
  ['"jonas-vingegaard-2", "RBB", "Aleksandr Vlasov"', '"aleksandr-vlasov", "RBB", "Aleksandr Vlasov"'],
  ['"mattias-skjelmose-2", "LTK", "Moreno Hofland"', '"moreno-hofland", "LTK", "Moreno Hofland"'],
  ['"lenni? ", "GFA", "Lenny Hardouin"', '"maxime-jourdan", "GFA", "Maxime Jourdan"'],
  ['"otto-willer? ", "MOV", "Óscar Rodríguez"', '"oscar-rodriguez", "MOV", "Óscar Rodríguez"'],
  ['"daniel-vidal? ", "AST", "Danilo Celano? non — Davide Martinelli"', '"davide-martinelli", "AST", "Davide Martinelli"'],
  ['"neilson-powless", "EFE", "Nels? non — Neilson Powless"', '"neilson-powless", "EFE", "Neilson Powless"'],
  ['"arno-claerhout", "LOT", "Arnaud? non — Arno Claerhout"', '"arno-claerhout", "LOT", "Arno Claerhout"'],
  ['"jensen? ", "LOT", "Liam Slock"', '"liam-slock", "LOT", "Liam Slock"'],
  ['"sebastian? ", "LOT", "Matteo Malucelli"', '"matteo-malucelli", "LOT", "Matteo Malucelli"'],
  ['"lars-ramfelt", "ARK", "Lars? non — Lucas Plapp? non — Lars Ramfelt"', '"lars-ramfelt", "ARK", "Lars Ramfelt"'],
  ['"stefan-koenig", "TUD", "Matias? non — Sebastian Reichenbach"', '"sebastian-reichenbach", "TUD", "Sebastian Reichenbach"'],
  ['"rapha-cavazza? ", "COF", "Raphaël Cavazza"', '"raphael-cavazza", "COF", "Raphaël Cavazza"'],
  ['"matteo-sobrero-q36", "Q36", "Alessandro Fedeli"', '"alessandro-fedeli", "Q36", "Alessandro Fedeli"'],
  ['"jaime? non — jacques-anquetil", "DCC"', '"jacques-anquetil", "DCC"'],
  ['"miguel? non — jean-stansky? non — fabien? ", "MOV", "Joaquim Rodríguez"', '"joaquin-rodriguez", "MOV", "Joaquim Rodríguez"'],
  ['"roger? non — sean-kelly", "LOT", "Sean Kelly"', '"sean-kelly", "LOT", "Sean Kelly"'],
  ['"mark-cavendish-record", "SOJ"', '"mark-cavendish", "SOJ"'],
  ['"matevz-govek"', '"matevz-govek"'],
  ['why: "Vainqueur de Paris-Roubaix? non — 2e de l\'Amstel"', 'note: "Vainqueur de Dwars door Vlaanderen 2021"'],
];

// 2) Delete the duplicated Cavendish row (the "ancien" version inside the Astana block)
const dupRegex = /\n\s*\["mark-cavendish", "SOJ", "Mark Cavendish", "Île de Man",[\s\S]*?\],(?=\n)/;

for (const file of files) {
  let s = fs.readFileSync(file, "utf8");
  for (const [a, b] of explicit) {
    if (s.includes(a)) s = s.split(a).join(b);
  }
  if (file.endsWith("riders2.ts")) {
    if (dupRegex.test(s)) s = s.replace(dupRegex, "");
  }
  // generic removal of hedging artefacts: "wrong bit? non — right bit" -> "right bit"
  s = s.replace(/[^;,|"'“”]*\?\s*(?:non|Non)\s*(?:[—–:-]{1,3}\s*)?/g, "");
  // dangling "?" just before a closing quote in identifiers: "foo? " -> "foo"
  s = s.replace(/([A-Za-z0-9À-ÿ\-_.]+)\?\s*"/g, '$1"');
  // tidy double punctuation / spaces left behind
  s = s.replace(/,\s*,/g, ",").replace(/;\s*;/g, ";").replace(/\|\|\s*\|\|/g, "||")
       .replace(/>\s*—\s*/g, ">").replace(/\s+→\s+—/g, " →").replace(/""\s*""/g, '""')
       .replace(/,\s*\|/g, "|").replace(/\|\s*,/g, "|").replace(/"\s*\|\s*"/g, '","');
  fs.writeFileSync(file, s);
  console.log("nettoyé:", file);
}
