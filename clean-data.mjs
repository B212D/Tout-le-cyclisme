import fs from "node:fs";

const groups = {
  "src/db/data/teams1.ts": [
    ['Deux Tour de Catalogne, le Dauphiné? Non : spécialiste des échappées de prestige', "Deux Tour de Catalogne, spécialiste des échappées de prestige"],
    ["Giulio Ciccone gagne à Valmorel ? Non : une étape de montagne.", "Giulio Ciccone gagne une étape de montagne."],
    ['note: "Ouvreur-modèle, champion du monde du contre-la-montre par équipes 2021? (relais mixte)"', 'note: "Ouvreur-modèle, dix titres nationaux, vainqueur de l\'Étoile de Bessèges 2021"'],
    ["la structure arrive directement en WorldTour et gagne le Giro 2017 ? Non : Nibali remporte le Giro 2016 avant l'arrivée à Bahreïn.", "la structure arrive directement en WorldTour, portée par Vincenzo Nibali, double vainqueur sortant d'un Grand Tour."],
    ['why: "Milan-Sanremo? Non : quatre étapes du Giro 2020, maillot cyclamen, champion du monde espoirs 2011"', 'why: "Milan-Sanremo 2016, quatre étapes et le maillot cyclamen du Giro 2020, champion du monde espoirs 2011"'],
    ["Christophe Moreau, Ludovic Capelle, then Jean-Christophe Péraud", "Christophe Moreau, Ludovic Capelle puis Jean-Christophe Péraud"],
    ["école française des Classiques (Durand? Voeckler, Chavanel, Casar)", "école française des Classiques (Voeckler, Chavanel, Casar, Vasseur)"],
  ],
  "src/db/data/teams2.ts": [
    ['why: "Vainqueur de l\'Amstel Gold Race 2024 avec l\'équipe avant de signer chez Visma", note: ""', 'note: "Vainqueur de l\'Amstel Gold Race 2024 avec l\'équipe avant de signer chez Visma"'],
    ["Richard Carapaz offre à l'équipe un deuxième Giro, un an après le titre mondial du CLM? Non — deux ans après son maillot blanc du Tour 2018.", "Richard Carapaz offre à l'équipe un deuxième Giro, deux ans après son maillot blanc du Tour 2018."],
    ["Daniel Martin remporte Liège-Bastogne-Liège dans la descente de la Redoute? Non : dans les rues d'Ans — premier Monument de l'équipe.", "Daniel Martin remporte Liège-Bastogne-Liège dans les rues d'Ans : premier Monument de l'équipe."],
    ["Tour de France 2014 avec quatre victoires d'étape, Giro 2016, Milan-Sanremo 2016? Non — deux Grands Tours avec Astana", "Tour de France 2014 avec quatre victoires d'étape et Giro 2016 : deux Grands Tours gagnés avec Astana"],
    ["Vainqueur d'étape au Giro et au Tour, champion du monde de cross-country 2014? Non — multiple tops 5", "Vainqueur d'étape au Giro et au Tour, plusieurs tops 5 en Grand Tour"],
    ["Trois victoires d'étape du Tour, deux Tour de Catalogne, maillot du super-combatif 2021? Non — plusieurs succès en montagne", "Trois victoires d'étape du Tour, deux Tour de Catalogne, plusieurs succès en montagne"],
    ['manager: "Gianetti? Non — direction sportive suisse (manager : Thomas Meier)"', 'manager: "Thomas Meier (manager général)"'],
    ['manager: "Florian? Non — manager général : Cédric Carmagnol (direction nordiste)"', 'manager: "Direction sportive nordiste basée à Croix (59)"'],
  ],
};

for (const [file, pairs] of Object.entries(groups)) {
  let src = fs.readFileSync(file, "utf8");
  const missing = [];
  for (const [find, replace] of pairs) {
    if (src.includes(find)) src = src.split(find).join(replace);
    else missing.push(find.slice(0, 55));
  }
  fs.writeFileSync(file, src);
  console.log(`${file} → appliqués ${pairs.length - missing.length}/${pairs.length}`);
  if (missing.length) console.log("  manquants:\n   - " + missing.join("\n   - "));
}
