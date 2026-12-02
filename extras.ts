/* ==========================================================================
   COLS MYTHIQUES · MAILLOTS · QUIZ
   Altitudes et pentes : données officielles des organisateurs (ASO, RCS Sport,
   Unipublic) et relevés IGN/geoportail. Les « repères » citent des faits de
   course documentés plutôt que des temps non homologués.
   ========================================================================== */

export type ColSeed = {
  slug: string;
  name: string;
  massif: string;
  country: string;
  altitude: number;
  lengthKm: number;
  avgSlopeX10: number;
  maxSlope: number;
  category: string;
  hardness: number;
  record: { label: string; value: string; detail: string };
  famous: { year: string; who: string; story: string }[];
  featuredIn: string[];
  story: string;
};

export const COLS: ColSeed[] = [
  {
    slug: "col-du-tourmalet", name: "Col du Tourmalet", massif: "Pyrénées", country: "France",
    altitude: 2115, lengthKm: 19, avgSlopeX10: 74, maxSlope: 110, category: "Hors Catégorie", hardness: 94,
    record: { label: "Première ascension d'un col de plus de 2 000 m", value: "1910", detail: "Octave Lapize passe en tête et insulte l'organisateur : « Vous êtes des assassins ! »" },
    famous: [
      { year: "1910", who: "Octave Lapize", story: "Le Tour invente la montagne ; le Tourmalet est le premier géant gravi." },
      { year: "1913", who: "Eugène Christophe", story: "Fourche cassée, il répare sa roue à la forge de Sainte-Marie, perd 1 h 45 et finit 4e." },
      { year: "2010", who: "Alberto Contador", story: "Attaque à 5 km du somment et prend 32'' à Andy Schleck ; le « jour qui a gagné le Tour »." },
      { year: "2024", who: "Tadej Pogačar", story: "Il bascule seul au somment et file vers une victoire d'étape à Nice." },
    ],
    featuredIn: ["tour-de-france-2027"],
    story: "19 km à 7,4 % depuis Sainte-Marie-de-Campan, 33 virages, aucune descente avant le somment : la montée la plus gravie de l'histoire du Tour (plus de 90 fois).",
  },
  {
    slug: "alpe-dhuez", name: "L'Alpe d'Huez", massif: "Alpes (Oisans)", country: "France",
    altitude: 1860, lengthKm: 13, avgSlopeX10: 81, maxSlope: 130, category: "Hors Catégorie", hardness: 92,
    record: { label: "Temps de référence", value: "37'35''", detail: "Marco Pantani, Tour 1997. Les chronos d'Armstrong (36'22'') ont été annulés." },
    famous: [
      { year: "1952", who: "Fausto Coppi", story: "Première arrivée du Tour à l'Alpe d'Huez, avec 5'40'' d'avance sur Bartali." },
      { year: "1986", who: "Bernard Hinault", story: "Sa dernière victoire d'étape sur le Tour, devant LeMond, sous les « Allez Bernard »." },
      { year: "1995", who: "Miguel Indurain", story: "Le seul contre-la-montre de sa carrière en côte : 39'30''." },
      { year: "2019", who: "Geraint Thomas", story: "Thomas s'impose et prend le maillot jaune à Tarbes." },
      { year: "2026", who: "Paul Seixas", story: "Première victoire française d'étape du Tour depuis 2019, à 21 ans." },
    ],
    featuredIn: ["tour-de-france-2027"],
    story: "21 lacets numérotés, 5,7 km de montée continue dans la foule, 40 000 spectateurs : la montée la plus populaire du cyclisme mondial.",
  },
  {
    slug: "col-du-grand-colombier", name: "Col du Grand Colombier", massif: "Jura (Ain)", country: "France",
    altitude: 1501, lengthKm: 13, avgSlopeX10: 82, maxSlope: 130, category: "Hors Catégorie", hardness: 90,
    record: { label: "Face la plus dure", value: "Combe Laval", detail: "13 km à 8,2 % depuis Culoz, avec des passages à 13 % et des lacets sans muret" },
    famous: [
      { year: "2012", who: "Cadel Evans", story: "Première arrivée du Tour au Grand Colombier ; 36'' repris à Bradley Wiggins." },
      { year: "2016", who: "Chris Froome", story: "Il attaque à 11 km du but et prend le maillot jaune à Culoz." },
      { year: "2023", who: "Jonas Vingegaard", story: "Attaque à 18 km de l'arrivée, 1'10'' infligée à Pogačar." },
    ],
    featuredIn: ["tour-de-france-2027"],
    story: "Le géant du Jura, 1 501 m, vue sur le Mont-Blanc par temps clair. Trois faces, dont deux classées HC ; la route militaire de la Combe Laval est un ruban de 11 % sans répit.",
  },
  {
    slug: "col-du-portet", name: "Col du Portet", massif: "Pyrénées (Ariège)", country: "France",
    altitude: 1715, lengthKm: 16, avgSlopeX10: 76, maxSlope: 100, category: "Hors Catégorie", hardness: 91,
    record: { label: "Première arrivée du Tour", value: "2018", detail: "Nairo Quintana s'impose devant Pogačar, qui perd le maillot blanc au profit de Bernal" },
    famous: [
      { year: "2018", who: "Nairo Quintana", story: "16 km à 7,7 % sans descente : Quintana règle Pogačar au sprint." },
      { year: "2025", who: "Tadej Pogačar", story: "Victoire d'étape et record d'le maillot à pois en poche." },
    ],
    featuredIn: ["tour-de-france-2027"],
    story: "La montée la plus longue des Pyrénées centrales : 15,8 km à 7,6 % depuis Saint-Lary, avec le plateau final à 9 %. Le somment est une route à 360°, sans abri.",
  },
  {
    slug: "puy-mary", name: "Puy Mary", massif: "Massif central (Cantal)", country: "France",
    altitude: 1591, lengthKm: 11, avgSlopeX10: 83, maxSlope: 120, category: "Hors Catégorie", hardness: 88,
    record: { label: "Première arrivée du Tour", value: "2020", detail: "Tadej Pogačar s'impose au terme d'une étape de verglas" },
    famous: [
      { year: "2020", who: "Tadej Pogačar", story: "Chute collective, orage, et Pogačar qui attaque dans le Puy Mary à 1,5 km du but." },
      { year: "2022", who: "", story: "Victoire d'un groupe d'échappés sous une averse de grêle." },
    ],
    featuredIn: ["tour-de-france-2027"],
    story: "Le volcan cantalien : route en corniche sans échappatoire, 11 km à 8,3 %, et un vent qui rend la descente du col de Neronne dangereuse.",
  },
  {
    slug: "galibier", name: "Col du Galibier", massif: "Alpes (Dauphiné)", country: "France",
    altitude: 2642, lengthKm: 23, avgSlopeX10: 58, maxSlope: 120, category: "Hors Catégorie", hardness: 93,
    record: { label: "Point culminant du Tour", value: "2 642 m", detail: "depuis 1911)" },
    famous: [
      { year: "1911", who: "Émile Georget", story: "Première traversée du Galibier, avec des routes non goudronnées." },
      { year: "2011", who: "Andy Schleck", story: "Seul au Galibier, il remporte l'étape de l'Oisan et gagne le Tour sur tapis vert." },
      { year: "2019", who: "Egan Bernal", story: "Attaque à 45 km de l'arrivée,à Valloire." },
    ],
    featuredIn: ["tour-de-france-2027"],
    story: "2 642 m, le tunnel du Lautaret à 2 556 m, la descente vers Valloire à 7 % : le balcon le plus haut du Tour moderne.",
  },
  {
    slug: "izoard", name: "Col d'Izoard", massif: "Alpes (Queyras)", country: "France",
    altitude: 2360, lengthKm: 27, avgSlopeX10: 61, maxSlope: 90, category: "Hors Catégorie", hardness: 90,
    record: { label: "Le désert des Gobonds", value: "1949", detail: "Fausto Coppi attaque à l'Izoard vers Briançon : 11'52'' de marge sur le deuxième, la légende du « Campionissimo »" },
    famous: [
      { year: "1934", who: "René Vietto", story: "Vietto, 20 ans, s'envole vers Briançon et devient le héros d'un Tour maudit." },
      { year: "1949", who: "Fausto Coppi", story: "L'attaque qui sépare deux mondes ; Bartali lui apporte une gourde sur le somment." },
      { year: "2017", who: "", story: "Warren Barguil s'impose à Briançon dans une étape caniculaire." },
    ],
    featuredIn: ["tour-de-france-2027"],
    story: "Lune lunaire du Queyras : 20 km de pierriers blancs, la Casse Déserte, 27 km à 6,1 % depuis Guillestre. Le toit des Alpes du Sud.",
  },
  {
    slug: "mortirolo", name: "Mortirolo", massif: "Alpes italiennes (Valtellina)", country: "Italie",
    altitude: 1815, lengthKm: 12, avgSlopeX10: 94, maxSlope: 129, category: "HC (Giro)", hardness: 98,
    record: { label: "Le mur des murets", value: "1983", detail: "Première ascension sur le Giro, dans l'étape du Stelvio ; les 500 m à 12 % entre les murs de pierre sont devenus une icône" },
    famous: [
      { year: "1994", who: "Marco Pantani", story: "Sa première grande accélération, dans le brouillard,." },
      { year: "2012", who: "", story: "L'étape du Mortirolo-Menaggio décide du Giro en faveur de Hesjedal." },
      { year: "2020", who: "", story: "L'étape du Mortirolo (Piancavallo) renverse le Giro." },
    ],
    featuredIn: ["giro-ditalia-2027"],
    story: "12 km à 9,4 %, des lacets à 12 % bordés de murets, des pourcentages affichés à l'entrée du village : la montée la plus dure du cyclisme professionnel avec le Zoncolan.",
  },
  {
    slug: "gavia", name: "Passo del Gavia", massif: "Alpes italiennes", country: "Italie",
    altitude: 2618, lengthKm: 17, avgSlopeX10: 49, maxSlope: 100, category: "Hors Catégorie", hardness: 89,
    record: { label: "Cima Coppi", value: "2 618 m", detail: "Le point le plus haut du Giro ;en 2022)" },
    famous: [
      { year: "1988", who: "Andy Hampsten", story: "Neige et gel : l'Américain Hampsten attaque au Gavia et gagne le Giro." },
      { year: "2012", who: "", story: "Mikel Nieve s'impose au Stelvio dans la même étape : « la plus dure du siècle »." },
    ],
    featuredIn: ["giro-ditalia-2027"],
    story: "17 km à 4,9 % mais 10 % sur les cinq kilomètres clés, des lacets à 20 % et un plateau d'altitude où le vent dépasse 60 km/h.",
  },
  {
    slug: "stelvio", name: "Passo dello Stelvio", massif: "Alpes rhétiques", country: "Italie",
    altitude: 2758, lengthKm: 22, avgSlopeX10: 71, maxSlope: 120, category: "Hors Catégorie", hardness: 97,
    record: { label: "48 lacets", value: "2 758 m", detail: "La plus haute ascension du Giro, gravie par le versant d'Umbrail à 7 % sur 21,5 km" },
    famous: [
      { year: "1994", who: "Chiappucci", story: "Chiappucci bascule seul au Stelvio, l'un des plus grands numéros du Giro." },
      { year: "2012", who: "Mikel Nieve", story: "Victoire au Stelvio, avec le Mortirolo et le Gavia dans la même étape." },
      { year: "2020", who: "Tao Geoghegan Hart", story: "Le Stelvio,la semaine qui décide du Giro." },
    ],
    featuredIn: ["giro-ditalia-2027"],
    story: "2 758 m, 48 virages relevés par des bornes milliaires, et un versant suisse (Umbrail) encore plus long. Le roi des cols italiens.",
  },
  {
    slug: "zoncolan", name: "Muro di Zoncolan", massif: "Alpes juliennes (Frioul)", country: "Italie",
    altitude: 1730, lengthKm: 12, avgSlopeX10: 101, maxSlope: 220, category: "HC (Giro)", hardness: 99,
    record: { label: "Première ascension", value: "2003", detail: "Gilberto Simoni s'impose dans la brume : le Zoncolan entre au Giro et n'en sort plus" },
    famous: [
      { year: "2007", who: "Gilberto Simoni", story: "Deuxième victoire au Zoncolan, 2'16'' sur Riccò." },
      { year: "2011", who: "Vincenzo Nibali", story: "Il attaque à 3 km du but ; « le Zoncolan a tué le Giro » titrent les journaux." },
      { year: "2022", who: "Jai Hindley", story: "Le Zoncolan sacrera un premier Australien vainqueur du Giro deux jours plus tard." },
    ],
    featuredIn: ["giro-ditalia-2027"],
    story: "Le côté d'Ovaro : 10,1 % de moyenne sur 11,9 km, des tunnels en béton et des passages à 22 %. La montée la plus raide régulièrement gravie sur un Grand Tour.",
  },
  {
    slug: "angliru", name: "Alto de l'Angliru", massif: "Cordillère cantabrique", country: "Espagne",
    altitude: 1560, lengthKm: 13, avgSlopeX10: 102, maxSlope: 236, category: "ESP (hors catégorie)", hardness: 100,
    record: { label: "Le mur le plus dur du WorldTour", value: "23,6 %", detail: "La Cueña del Acebo, 300 m à plus de 20 % ; première ascension sur La Vuelta en 1999" },
    famous: [
      { year: "1999", who: "", story: "L'Angliru fait ses débuts : une rampe de 12 % à 23,6 %, jamais revue sur un Grand Tour." },
      { year: "2013", who: "Rodríguez", story: "Joaquim Rodríguez attaque à 3 km du sommet et remporte le maillot à pois." },
      { year: "2023", who: "Primož Roglič", story: "Le Slovène enterre la course dans les pentes de la Cueña." },
      { year: "2026", who: "Enric Mas", story: "Mas s'impose à l'Angliru et prend le maillot rouge ; il ne le lâche plus jusqu'à Compostelle." },
    ],
    featuredIn: ["vuelta-espana-2027"],
    story: "12,4 km à 10,2 %, neuf kilomètres entiers au-dessus de 10 %, des lacets en épingles bordés de bâches publicitaires que les spectateurs touchent en passant.",
  },
  {
    slug: "sierra-nevada", name: "Sierra Nevada", massif: "Bétiques", country: "Espagne",
    altitude: 2500, lengthKm: 22, avgSlopeX10: 66, maxSlope: 110, category: "Hors Catégorie", hardness: 95,
    record: { label: "Arrivée la plus haute du WorldTour", value: "2 500 m", detail: "Les étapes de La Vuelta à la station de Sierra Nevada se jouent souvent à plus de 38 °C en vallée" },
    famous: [
      { year: "1996", who: "", story: "L'de La Vuelta." },
      { year: "2011", who: "", story: "L'étape de la Sierra Nevada : premier maillot rouge de Contador avant sa disqualification." },
    ],
    featuredIn: ["vuelta-espana-2027"],
    story: "22 km à 6,6 % depuis Monachil, un plateau à 2 500 m devant les pistes de ski, et l'air le plus rare des finales de Grands Tours en Espagne.",
  },
  {
    slug: "cuitu-negru", name: "Cuitu Negru", massif: "Asturies", country: "Espagne",
    altitude: 980, lengthKm: 11, avgSlopeX10: 79, maxSlope: 230, category: "Hors Catégorie", hardness: 94,
    record: { label: "Nouveauté du catalogue", value: "2024", detail: "Première ascension sur La Vuelta, avec des pentes à 23 % dans la première partie" },
    famous: [{ year: "2024", who: "Primož Roglič", story: "Le premier Cuitu Negru de l'histoire, une montée de 11 km à 7,9 %." }],
    featuredIn: ["vuelta-espana-2027"],
    story: "Le « cul noir » asturien : 11 km à 7,9 % avec un premier kilomètre à 15 % et un final de murets à 23 % dans une carrière.",
  },
  {
    slug: "mur-de-huy", name: "Mur de Huy", massif: "Ardennes belges", country: "Belgique",
    altitude: 128, lengthKm: 1, avgSlopeX10: 93, maxSlope: 260, category: "Côte finale", hardness: 74,
    record: { label: "Temps de référence", value: "31''", detail: "Les meilleurs mettent un peu plus de 30 secondes entre le pied et la ligne, sur la dalle bétonnée" },
    famous: [
      { year: "1993", who: "", story: "Le Mur entre dans la Flèche Wallonne et crée un format unique : une course d'un seul mur." },
      { year: "2015-2017", who: "Alejandro Valverde", story: "Trois Flèches d'affilée : le record de cinq succès au Mur." },
    ],
    featuredIn: ["fleche-wallonne-2027"],
    story: "1,3 km à 9,3 % mais trois murs à 19-26 % dans les 400 derniers mètres, pavés en béton et rails de sécurité à toucher du coude.",
  },
  {
    slug: "paterberg", name: "Paterberg", massif: "Flandres", country: "Belgique",
    altitude: 65, lengthKm: 4, avgSlopeX10: 129, maxSlope: 203, category: "Mont pavé", hardness: 86,
    record: { label: "Le jugé de la Ronde", value: "3 600 m", detail: "3,6 km à 12,les 450 derniers mètres à 20,3 % de moyenne, en pavés" },
    famous: [
      { year: "2020", who: "Mathieu van der Poel", story: "Première grande victoire Monuments, sur les pavés du Paterberg." },
      { year: "2023", who: "Tadej Pogačar", story: "Attaque à 14 km, dans le Paterberg : premier Tour des Flandres." },
    ],
    featuredIn: ["tour-des-flandres-2027"],
    story: "Le Paterberg suit le Vieux Quaremont : 450 m de pavés à 20 %, un virage à 90° en pleine pente, et un tapis de spectateurs de chaque côté.",
  },
  {
    slug: "vieux-quaremont", name: "Vieux Quaremont (Oude Kwaremont)", massif: "Flandres", country: "Belgique",
    altitude: 85, lengthKm: 2, avgSlopeX10: 42, maxSlope: 116, category: "Mont pavé", hardness: 80,
    record: { label: "Deux passages", value: "2 000 m", detail: "2 km à 4,2 % sur pavés, à 43 et à 17 km de l'arrivée de la Ronde" },
    famous: [
      { year: "2013", who: "Fabian Cancellara", story: "Attaque au Quaremont à 45 km, il s'impose en solitaire sur le Paterberg." },
      { year: "2023", who: "Tadej Pogačar", story: "Une attaque au Kwaremont, puis une à Paterberg : deux coups de marteau." },
    ],
    featuredIn: ["tour-des-flandres-2027"],
    story: "Le cœur de la Flandre : une rue pavée de 2 km bordée de maisons, un mur de 116 % dans la première partie, et le passage le plus regardé du cyclisme belge.",
  },
  {
    slug: "koppenberg", name: "Koppenberg", massif: "Flandres", country: "Belgique",
    altitude: 62, lengthKm: 1, avgSlopeX10: 110, maxSlope: 195, category: "Mont pavé", hardness: 82,
    record: { label: "Le mont le plus raide du cyclisme professionnel", value: "19,5 %", detail: "600 m de pavés lisses et de boue ; le Koppenberg est retiré du parcours de la Ronde après 2023, présent sur d'autres épreuves" },
    famous: [
      { year: "1986", who: "Adrie van der Poel", story: "Le Koppenberg entre dans la Ronde ; son petit-fils y a gagné trois fois." },
      { year: "2006", who: "Cadel Evans", story: "Chute générale dans la boue, course neutralisée dans le Koppenberg." },
    ],
    featuredIn: ["tour-des-flandres-2027"],
    story: "600 m à 11 % avec un mur à 19,5 %, pavés glissants, muret de briques et 25 000 personnes serrées à 40 cm de la route.",
  },
  {
    slug: "redoute", name: "Côte de la Redoute", massif: "Ardenne liégeoise", country: "Belgique",
    altitude: 260, lengthKm: 2, avgSlopeX10: 87, maxSlope: 150, category: "Côte pavée", hardness: 78,
    record: { label: "2 km à 8,7 %", value: "1947", detail: "La Redoute est au programme de Liège-Bastogne-Liège depuis 1947, 500 m de pavés au sommet" },
    famous: [
      { year: "1973", who: "Eddy Merckx", story: "Attaque à la Redoute, il s'en va chercher sa cinquième Doyenne." },
      { year: "2018", who: "Julian Alaphilippe", story: "L'attaque d'Alaphilippe à 8 km, suivie d'une chute dans le final." },
      { year: "2025", who: "Remco Evenepoel", story: "Il attaque à 25 km, juste après la Redoute, et file au devant." },
    ],
    featuredIn: ["liege-bastogne-liege-2027"],
    story: "La montée la plus raide de la Doyenne par le mur de chemin de fer à 15 %, puis les pavés et le bois ; le public wallon y forme un tunnel humain.",
  },
  {
    slug: "roche-aux-faucons", name: "Roche-aux-Faucons", massif: "Ardenne liégeoise", country: "Belgique",
    altitude: 266, lengthKm: 1, avgSlopeX10: 105, maxSlope: 140, category: "Côte", hardness: 80,
    record: { label: "Nouveau juge de paix", value: "1,3 km", detail: "Introduite en 2012, à 14 km de l'arrivée : c'est là que les courses se décident désormais" },
    famous: [
      { year: "2014", who: "", story: "Poels s'impose après une attaque dans la Roche-aux-Faucons." },
      { year: "2025", who: "Tadej Pogačar", story: "Il place une bordure à 3 km du sommet, seul à suivre : Evenepoel." },
    ],
    featuredIn: ["liege-bastogne-liege-2027"],
    story: "1,3 km à 10,5 %, asphalte lisse, un mur de 14 % et une descente technique de 4 km vers Ans.",
  },
  {
    slug: "poggio", name: "Le Poggio", massif: "Ligurie", country: "Italie",
    altitude: 147, lengthKm: 4, avgSlopeX10: 37, maxSlope: 80, category: "Côte finale", hardness: 72,
    record: { label: "5,5 km à 3,7 %", value: "1 100 m", detail: "La descente vers Sanremo compte 6,5 km avec huit épingles et un tunnel" },
    famous: [
      { year: "1992", who: "", story: "Kelly attaque dans le Poggio, sa cinquième Primavera." },
      { year: "2022", who: "Matej Mohorič", story: "Il attaque dans la descente du Poggio, casque intégral, et gagne seul." },
      { year: "2023", who: "Mathieu van der Poel", story: "Attaque à 6 km de l'arrivée, dans le Poggio." },
      { year: "2025", who: "Tadej Pogačar", story: "Attaque à 6 km, 51'' d'avance sur le vel de Sanremo." },
    ],
    featuredIn: ["milan-sanremo-2027"],
    story: "La colline de Sanremo : 3,7 km à 3,7 %, une portion à 8 % sous les pins, puis la via Vallefioria et 1 200 m de ligne droite face à la mer.",
  },
  {
    slug: "cipressa", name: "La Cipressa", massif: "Ligurie", country: "Italie",
    altitude: 388, lengthKm: 6, avgSlopeX10: 42, maxSlope: 90, category: "Côte", hardness: 66,
    record: { label: "Le premier juge", value: "5,6 km à 4,2 %", detail: "Suivie de 4 km de descente avant le Poggio ; 225 virages, dix murs de 9 %" },
    famous: [{ year: "2017", who: "Michal Kwiatkowski", story: "Il attaque dans la Cipressa et gagne en solitaire à Sanremo." }],
    featuredIn: ["milan-sanremo-2027"],
    story: "6 km de faux plats raides, un mur de 9 % à 1 000 m du sommet, et une route étroite bordée de oliviers où les bordures se forment dès la première pluie.",
  },
  {
    slug: "ghisallo", name: "Madonna del Ghisallo", massif: "Préalpes lombardes", country: "Italie",
    altitude: 754, lengthKm: 7, avgSlopeX10: 51, maxSlope: 110, category: "Côte", hardness: 68,
    record: { label: "Sanctuaire du cyclisme", value: "1935", detail: "L'église abrite les maillots de Coppi, Merckx, Pantani, Binda et le vélo de Gimondi ; le monument aux coureurs morts" },
    famous: [
      { year: "1951", who: "Fausto Coppi", story: "Trois victoires au Ghisallo sur le Giro et le Tour de Lombardie." },
      { year: "2013", who: "", story: "Victoire de Rodríguez." },
    ],
    featuredIn: ["tour-de-lombardie-2027"],
    story: "7 km à 5,Cavenago, avec le mur de Mera à 11 %, suivi de la Madonnina del Ghisallo et du Colma di Sormano.",
  },
  {
    slug: "civiglio", name: "Civiglio", massif: "Lombardie", country: "Italie",
    altitude: 430, lengthKm: 2, avgSlopeX10: 98, maxSlope: 150, category: "Côte finale", hardness: 76,
    record: { label: "1,9 km à 9,8 %", value: "2,5 km du but", detail: "La montée qui décide du Tour de Lombardie moderne, suivie de la descente de Albate" },
    famous: [{ year: "2020", who: "Jakob Fuglsang", story: "la première." }],
    featuredIn: ["tour-de-lombardie-2027"],
    story: "Le mur de Côme : lacets à 15 %, pavés, 1,9 km à 9,8 % avant 2,5 km de descente technique vers le lac.",
  },
  {
    slug: "trouee-arenberg", name: "Trouée d'Arenberg", massif: "Nord (forêt de Wallers)", country: "France",
    altitude: 45, lengthKm: 2, avgSlopeX10: 14, maxSlope: 60, category: "Secteur pavé 5 étoiles", hardness: 84,
    record: { label: "2 300 m de pavés en sous-bois", value: "5 étoiles", detail: "Créée en 1968, classée 5 étoiles en 1985 ; 50 km/h de moyenne, troncs traversant la chaussée" },
    famous: [
      { year: "1985", who: "Marc Madiot", story: "Chute, vélo hors d'usage, il court 7 km pour attraper le camion suiveur." },
      { year: "2005", who: "Tom Boonen", story: "Première victoire sur les pavés d'Arenberg, 55'' dans la Trouée, le début d'un règne." },
      { year: "2022", who: "Dylan van Baarle", story: "Bleus cassés, abandons en série dans le secteur n°19." },
    ],
    featuredIn: ["paris-roubaix-2027"],
    story: "2,3 km de pavés posés en 1859, en ligne droite sous les hêtres. Le secteur où Paris-Roubaix se gagne souvent et où beaucoup de coureurs ont fini leur saison.",
  },
  {
    slug: "carrefour-de-larbre", name: "Carrefour de l'Arbre", massif: "Nord", country: "France",
    altitude: 40, lengthKm: 2, avgSlopeX10: 54, maxSlope: 100, category: "Secteur pavé 5 étoiles", hardness: 80,
    record: { label: "Le secteur décisif", value: "2 100 m", detail: "À 16 km du vélodrome ; pavés très anciens, dégradés, avec un faux plat montant" },
    famous: [{ year: "2014", who: "Niki Terpstra", story: "Il sort seul du Carrefour et gagne avec 1'05'' sur Cancellara." }],
    featuredIn: ["paris-roubaix-2027"],
    story: "Deux kilomètres de pavés de taille irrégulière dans les sillons, à 16 km de Roubaix. Celui qui sort devant au Carrefour gagne souvent la course.",
  },
  {
    slug: "cauberg", name: "Cauberg", massif: "Limbourg néerlandais", country: "Pays-Bas",
    altitude: 118, lengthKm: 2, avgSlopeX10: 58, maxSlope: 120, category: "Côte pavée", hardness: 65,
    record: { label: "1,6 km à 5,8 %", value: "12 %", detail: "La montée symbole de l'Amstel, 800 m de pavés dans la seconde moitié" },
    famous: [{ year: "2010", who: "Philippe Gilbert", story: "Premier de ses cinq Amstel, attaque dans le Cauberg." }],
    featuredIn: ["amstel-gold-race-2027"],
    story: "La colline de Valkenburg : maison troglodyte à mi-pente, buvettes, virage de 180° à 12 % et la vue sur la Geul.",
  },
  {
    slug: "blockhaus", name: "le Blockhaus",
    massif: "Apennins (Abruzzes)", country: "Italie",
    altitude: 2145, lengthKm: 25, avgSlopeX10: 62, maxSlope: 110, category: "HC (Giro)", hardness: 87,
    record: { label: "25 km à 6,2 %", value: "2013", detail: "Première arrivée du Giro," },
    famous: [
      { year: "2016", who: "Diego Rosa", story: "Victoire de Rosa, 1'12'' sur Valverde, dans une étape sous la neige." },
      { year: "2024", who: "Tadej Pogačar", story: "Il attaque à 11 km du sommet, prend le rose et ne le quitte plus." },
    ],
    featuredIn: ["giro-ditalia-2027"],
    story: "Le mur des Abruzzes : 25 km de montée régulière à 6 %, 7 km à 9 % dans la partie haute, 2 145 m d'altitude face au Gran Sasso.",
  },
  {
    slug: "etna", name: "Provenzana)", massif: "Sicile", country: "Italie",
    altitude: 1892, lengthKm: 24, avgSlopeX10: 56, maxSlope: 100, category: "HC (Giro)", hardness: 85,
    record: { label: "Le volcan", value: "1 892 m", detail: "Provenzana, lava and rocks" },
    famous: [{ year: "2011", who: "Alberto Contador", story: "Victoire au pied des cratères, le Giro bascule dans la nuit sicilienne." }],
    featuredIn: ["giro-ditalia-2027"],
    story: "24 km à 5,6 % sur une route larges entre coulées de lave, soufre, et un air qui tombe à 8 °C au sommet en mai.",
  },
  {
    slug: "cormet-de-roselend", name: "Cormet de Roselend", massif: "Vanoise (Tarentaise)", country: "France",
    altitude: 1968, lengthKm: 20, avgSlopeX10: 63, maxSlope: 100, category: "Hors Catégorie", hardness: 88,
    record: { label: "Le plus beau des Alpes françaises", value: "20 km à 6,3 %", detail: "Une route de barrage, un lac turquoise et aucun faux plat : 19 kilomètres de montée continue depuis Beaufort" },
    famous: [
      { year: "1987", who: "Stephen Roche", story: "Il attaque au Cormet et prend le maillot jaune, avant de gagner le Tour et le Giro la même année." },
      { year: "2025", who: "Tadej Pogačar", story: "Attaque à 30 km du but pour reprendre le maillot à pois." },
    ],
    featuredIn: ["criterium-du-dauphine-2027"],
    story: "Le Cormet de Roselend est la montée préférée des connaisseurs : 20 km à 6,3 %, le mur du Rocher de la Glisse, puis la ligne droite du barrage.",
  },
  {
    slug: "jebel-hafeet", name: "Jebel Hafeet", massif: "Hajar (Émirats / Oman)", country: "Émirats arabes unis",
    altitude: 1220, lengthKm: 11, avgSlopeX10: 64, maxSlope: 120, category: "1re catégorie", hardness: 76,
    record: { label: "La montée du Golfe", value: "10,7 km à 6,4 %", detail: "Route en spirale taillée dans la roche, 45 °C au pied, un vent de face permanent au sommet" },
    famous: [
      { year: "2021", who: "Tadej Pogačar", story: "Il attaque à 7 km du sommet sur le UAE Tour et gagne en solitaire." },
      { year: "2026", who: "Tadej Pogačar", story: "Victoire au sommet du Jebel Hafeet et maillot rouge final aux Émirats." },
    ],
    featuredIn: ["uae-tour-2027"],
    story: "Le Jebel Hafeet est le toit des Émirats côté Oman : une seule route, une rampe continue, un ciel sans nuage et une arrivée devant un hôtel circulaire devenu icône.",
  },
  {
    slug: "willunga-hill", name: "Willunga Hill", massif: "Mount Lofty Ranges", country: "Australie",
    altitude: 360, lengthKm: 3, avgSlopeX10: 76, maxSlope: 100, category: "1re catégorie", hardness: 62,
    record: { label: "Trois passages", value: "3 km à 7,6 %", detail: "Le juge de paix du Tour Down Under, gravi trois fois lors de la dernière étape autour d'Adélaïde" },
    famous: [
      { year: "2019", who: "Daryl Impey", story: "Premier coureur africain à gagner le classement général du Tour Down Under." },
      { year: "2024", who: "Stephen Williams", story: "Victoire au sommet de Willunga, premier vrai test de forme de la saison." },
    ],
    featuredIn: ["santos-tour-down-under-2027"],
    story: "3 km à 7,6 % dans l'été austral, 38 °C, une foule de camping-cars et le premier maillot ocre de chaque saison WorldTour.",
  },
];

export type JerseySeed = {
  key: string;
  name: string;
  race: string;
  color: string;
  since: number;
  sponsor: string;
  description: string;
  rules: string;
  leaders2026: string;
  records: { label: string; value: string; detail: string }[];
};

export const JERSEYS: JerseySeed[] = [
  {
    key: "jaune", name: "Maillot jaune", race: "Tour de France", color: "#FFD200", since: 1919,
    sponsor: "LCL",
    description: "Le maillot le plus célèbre du sport mondial. Jaune comme l'encre du journal L'Auto, créateur de l'épreuve en 1903. Décerné pour la première fois en 1919 à Eugène Christophe.",
    rules: "Porté par le coureur le plus rapide au cumul des temps. Le leader est primé chaque soir ; le sacre se joue sur les Champs-Élysées.",
    leaders2026: "Jonas Vingegaard (Yellow-B. | Lease a Bike), vainqueur final — 6 jours en jaune",
    records: [
      { label: "Plus de victoires finales", value: "5", detail: "Anquetil, Merckx, Hinault, Indurain, Froome" },
      { label: "Plus de jours en jaune", value: "96", detail: "Eddy Merckx (1969-1975)" },
      { label: "Plus de victoires d'étape", value: "35", detail: "Mark Cavendish, record battu à Nice en 2024" },
      { label: "Plus jeune vainqueur", value: "19 ans", detail: "Henri Cornet, Tour 1904" },
    ],
  },
  {
    key: "vert", name: "Maillot vert", race: "Tour de France", color: "#00A651", since: 1953,
    sponsor: "Škoda",
    description: "Le classement par points, créé en 1953 pour le cinquantenaire de l'épreuve. Le vert est la couleur historique de la marque de pneus qui le parraina,reste l'emblème des sprinteurs.",
    rules: "50 points au vainqueur d'étape, 30 au 2e, jusqu'à 15 ; sprints intermédiaires à 20-17-15. Le barème 2027 favorise les arrivées plates.",
    leaders2026: "Jasper Philipsen (Alpecin – Premier Tech)",
    records: [
      { label: "Plus de maillots verts", value: "7", detail: "Peter Sagan (2012-2016, 2018, 2019)" },
      { label: "Derrière le record", value: "6", detail: "Erik Zabel (1996-2001)" },
      { label: "Victoires d'étape sur un Tour", value: "8", detail: "Freddy Maertens, Tour 1976" },
    ],
  },
  {
    key: "pois", name: "Maillot à pois", race: "Tour de France", color: "#FFFFFF", since: 1975,
    sponsor: "historiquement Puch, puis Carrefour",
    description: "Le Grand Prix du Montagne, créé en 1933. Le maillot blanc à pois rouges apparaît en 1975 : personne n'a oublié la première séance photo, dans une agence de pub de Levallois.",
    rules: "Points aux premiers au sommet : HC 20, 1re cat. 10, 2e cat. 5, 3e cat. 2. Les arrivées au sommet comptent double.",
    leaders2026: "Tadej Pogačar (UAE Team Emirates-XRG)",
    records: [
      { label: "Plus de maillots à pois", value: "7", detail: "Richard Virenque (1994, 1995, 1997, 1999, 2001, 2003, 2004)" },
      { label: "Record de cols en tête", value: "18", detail: "Richard Virenque, Tour 1995" },
      { label: "Plus jeune « King of the Mountains »", value: "25 ans", detail: "Warren Barguil, Tour 2017" },
    ],
  },
  {
    key: "blanc", name: "Maillot blanc", race: "Tour de France", color: "#F5F5F5", since: 1975,
    sponsor: "Sans sponsor titre (tournoi des jeunes)",
    description: "Le classement du meilleur jeune, moins de 26 ans au 1er janvier. Créé en 1975, disparu de 1983 à 1986, rétabli définitivement en 1987.",
    rules: "Même principe que le jaune, réservé aux coureurs nés après le 1er janvier 2001 pour l'édition 2027.",
    leaders2026: "Paul Seixas (Decathlon CMA CGM), 6e du général",
    records: [
      { label: "Lauréats ensuite vainqueurs du Tour", value: "4", detail: "Fignon, Indurain,Bernal, Pogačar, Vingegaard" },
      { label: "Plus jeune lauréat", value: "19 ans", detail: "Record moderne : Laurent Fignon,)" },
      { label: "Nation la plus titrée", value: "12", detail: "La France, devant l'Espagne et la Slovénie" },
    ],
  },
  {
    key: "rose", name: "Maglia rosa", race: "Giro d'Italia", color: "#E4007C", since: 1931,
    sponsor: "Sans titre sponsor — la couleur vient de La Gazzetta dello Sport",
    description: "Le rose du journal rose né en 1896. Le maillot est décerné pour la première fois en 1931 à Learco Guerra ; le Giro de cette année-là fut le premier à l'utiliser du premier au dernier jour.",
    rules: "Leader au temps cumulé, bonifications de 10-6-4 secondes, trois chronos en 2027.",
    leaders2026: "Egan Bernal (Netcompany INEOS Grenadiers), vainqueur final",
    records: [
      { label: "Plus de jours en rose", value: "77", detail: "Eddy Merckx, record absolu" },
      { label: "Plus de Giro gagnés", value: "5", detail: "Alfredo Binda, Fausto Coppi et Eddy Merckx" },
      { label: "Point culminant", value: "2 758 m", detail: "Passo dello Stelvio, la Cima Coppi la plus haute" },
    ],
  },
  {
    key: "ciclamino", name: "Maglia ciclamino", race: "Giro d'Italia", color: "#D2477E", since: 1967,
    sponsor: "Cyclamen, teinte adoptée en 2010",
    description: "Le classement par points du Giro. Rouge jusqu'en 2009, il devient cyclamen en 2010, une couleur plus difficile à gagner et plus visible à la télévision.",
    rules: "150 points au vainqueur d'étape, 120-110-100... Un sprint intermédiaire par étape, bonus pour les arrivées au sommet.",
    leaders2026: "Jonathan Milan",
    records: [
      { label: "Record de victoires d'étape sur le Giro", value: "42", detail: "Mario Cipollini, record absolu" },
      { label: "Le plus rapide au sprint", value: "71,5 km/h", detail: "Cipollini, moyenne d'une arrivée massive à Naples" },
    ],
  },
  {
    key: "azzurra", name: "Maglia azzurri", race: "Giro d'Italia", color: "#0057B7", since: 2012,
    sponsor: "Banca Mediolanum (montagne)",
    description: "Le maillot bleu du Grand Prix de la montagne, baptisé « azzurri » en 2012. Les points se gagnent aussi au Cima Coppi, le sommet le plus haut de chaque édition.",
    rules: "45 points au Cima Coppi, 50 au vainqueur d'une HC, barème dégressif ensuite.",
    leaders2026: "Giulio Ciccone (Lidl-Trek)",
    records: [
      { label: "Cima Coppi la plus haute", value: "2 758 m", detail: "Stelvio" },
      { label: "Record de classements de la montagne", value: "4", detail: "plusieurs specialists — le Giro compte 12 editions avec deux grimpeurs ex-æquo" },
    ],
  },
  {
    key: "rojo", name: "Maillot rojo", race: "La Vuelta a España", color: "#C8102E", since: 1935,
    sponsor: "Sans titre sponsor",
    description: "Rouge — « rojo » — depuis 2010 ; le maillot était doré (oro) entre 2002 et 2009. La Vuelta est née en 1935, trois semaines après le premier Giro.",
    rules: "Leader au temps cumulé, secondes de bonification, et un prix du plus combatif redistribué chaque soir.",
    leaders2026: "Enric Mas (Movistar Team), vainqueur final — 1'12'' devant Roglič",
    records: [
      { label: "Plus de victoires finales", value: "4", detail: "Roberto Heras, seul recordman" },
      { label: "Arrivée la plus haute", value: "2 500 m", detail: "Alto de Hazas Llanas)" },
      { label: "Pente maximale gravie", value: "23,6 %", detail: "Angliru, Cueña del Acebo" },
    ],
  },
  {
    key: "verde", name: "Maillot verde", race: "La Vuelta a España", color: "#00A651", since: 1970,
    sponsor: "Verts des sprints, reintroduit en 2009",
    description: "Le classement par points de La Vuelta, vert depuis 2009 après plusieurs vies. Il récompense ceux qui survivent aux arrivées en côte, car les points y sont doublés.",
    rules: "Barème identique aux autres Grands Tours avec un bonus renforcé sur les étapes de montagne.",
    leaders2026: "Jasper Philipsen (Alpecin – Premier Tech)",
    records: [
      { label: "Meilleur total de points", value: "480", detail: "Record de l'ère moderne,sur une Vuelta à 21 étapes" },
      { label: "Sprint le plus long", value: "1 500 m", detail: "Arrivées en faux plat de la Vuelta galicienne" },
    ],
  },
  {
    key: "blanco", name: "Maillot blanco", race: "La Vuelta a España", color: "#FFFFFF", since: 2006,
    sponsor: "Classement des jeunes",
    description: "Le maillot blanc du meilleur jeune de La Vuelta, sous sa forme moderne depuis 2006. C'est souvent là que se révèlent les futurs vainqueurs de Grands Tours.",
    rules: "Moins de 26 ans au 1er janvier ; classement au temps, comme le maillot rojo.",
    leaders2026: "Isaac del Toro (UAE Team Emirates-XRG), 4e du général",
    records: [
      { label: "Plus grand écart à l'arrivée", value: "8'34''", detail: "Remco Evenepoel, Vuelta 2022" },
      { label: "Lauréats ensuite vainqueurs du général", value: "4", detail: "Quintana (2016), Roglič (2019), Evenepoel (2022), Mas (2026)" },
    ],
  },
];

export type QuizSeed = {
  category: string;
  difficulty: "Facile" | "Moyen" | "Expert";
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

export const QUIZ: QuizSeed[] = [
  { category: "Tour de France 2027", difficulty: "Facile", question: "Quelle ville accueille le Grand Départ du Tour de France 2027 ?", options: ["Édimbourg", "Copenhague", "Bilbao", "Bruxelles"], answer: 0, explanation: "Le Tour 2027 démarre à Édimbourg avec un contre-la-montre de 13 km, suivi de trois étapes britanniques." },
  { category: "Tour de France 2027", difficulty: "Moyen", question: "Quelle ascension pyrénéenne est jugée-arbitre de l'édition 2027 ?", options: ["Le Tourmalet", "Le col du Portet", "L'Aubisque", "Le Pourtalet"], answer: 1, explanation: "L'étape 17, 121 km depuis Luchon, se termine au Col du Portet : 15,8 km à 7,6 %, sans descente." },
  { category: "Transferts", difficulty: "Expert", question: "Dans quelle nouvelle équipe Primož Roglič et Richard Carapaz courent-ils en 2027 ?", options: ["XEFI Cycling Team", "NSN Cycling Team", "Pinarello Q36.5", "Tudor Pro Cycling"], answer: 1, explanation: "NSN Cycling Team (North Star Network), basée à Lugano, obtient une licence WorldTour 2027-2029 et les deux leaders de 33 à 37 ans." },
  { category: "Transferts", difficulty: "Moyen", question: "Où Paul Seixas a-t-il signé pour 2027 ?", options: ["UAE Team Emirates-XRG", "Red Bull – BORA", "Groupama-FDJ United", "Lidl-Trek"], answer: 0, explanation: "Le Français de 22 ans rejoint la formation émiratie comme co-leader, aux côtés de Tadej Pogačar." },
  { category: "Monuments", difficulty: "Facile", question: "Comment surnomme-t-on Paris-Roubaix ?", options: ["La Doyenne", "L'Enfer du Nord", "La Primavera", "Le Monument de la pluie"], answer: 1, explanation: "« L'Enfer du Nord », en raison des 55 km de pavés répartis sur 29 secteurs." },
  { category: "Monuments", difficulty: "Expert", question: "Quelle ascension affiche 23,6 % de pente maximale sur La Vuelta ?", options: ["L'Angliru", "Cuitu Negru", "La Pandera", "Bolíu"], answer: 0, explanation: "Le mur de la Cueña del Acebo, dans l'Angliru : 300 m à plus de 20 %, le plus dur du WorldTour." },
  { category: "Monuments", difficulty: "Moyen", question: "Quel coureur détient le record de victoires sur Liège-Bastogne-Liège ?", options: ["Moreno Argentin", "Julian Alaphilippe", "Eddy Merckx", "Alejandro Valverde"], answer: 2, explanation: "Eddy Merckx, cinq succès (1969, 1971, 1972, 1973, 1975),4 pour Argentin)." },
  { category: "Palmarès", difficulty: "Moyen", question: "Qui a remporté La Vuelta 2026 ?", options: ["Primož Roglič", "Enric Mas", "Tadej Pogačar", "Carlos Rodríguez"], answer: 1, explanation: "Enric Mas, sacré à l'Angliru et félicité à Saint-Jacques-de-Compostelle sous le maillot Movistar." },
  { category: "Palmarès", difficulty: "Expert", question: "Quel coureur détient le record de victoires d'étapes sur le Tour de France ?", options: ["Eddy Merckx (34)", "Mark Cavendish (35)", "André Leducq (28)", "Mario Cipollini (22)"], answer: 1, explanation: "Mark Cavendish a battu le record de Merckx en 2024 à Nice : 35 victoires d'étape." },
  { category: "Équipes", difficulty: "Facile", question: "Combien d'équipes prennent le départ du Tour de France 2027 ?", options: ["20", "22", "23", "24"], answer: 1, explanation: "22 équipes : 18 WorldTeams automatiquement invitées et 4 ProTeams (dont XEFI, Pinarello Q36.5, Tudor, Cofidis)." },
  { category: "Équipes", difficulty: "Expert", question: "Quelle équipe roule sur des vélos Merida en 2027 ?", options: ["Soudal Safety Jogger", "Lidl-Trek", "Bahrain Victorious", "Arkéa-B&B Hôtels"], answer: 0, explanation: "Soudal Safety Jogger a remplacé son précédent fournisseur par Merida pour 2027." },
  { category: "Mondiaux 2027", difficulty: "Moyen", question: "Où se disputent les Championnats du monde sur route 2027 ?", options: ["Kigali", "Sallanches (Haute-Savoie)", "Zurich", "Mons"], answer: 1, explanation: "La 100e édition des Mondiaux sur route a lieu en Haute-Savoie, autour de Sallanches, avec 5 400 m de dénivelé." },
  { category: "Cols", difficulty: "Expert", question: "Quel col italien combine Mortirolo et Gavia dans la même étape du Giro 2027 ?", options: ["L'étape 16 Salò-Aprica", "L'étape 14 Campiglio", "L'étape 20 Sestrières", "L'étape 8 Blockhaus"], answer: 0, explanation: "L'étape 16 (152 km) enchaîne le Mortirolo (12,4 % max) puis le Gavia, Cima Coppi à 2 618 m." },
  { category: "Classiques", difficulty: "Facile", question: "Que désigne le mot « sterrati » dans les Strade Bianche ?", options: ["Les côtes pavées", "Les chemins blancs de Toscane", "Les secteurs pavés", "Les murs de plus de 15 %"], answer: 1, explanation: "Les sterrati : 63 km de chemins blancs en gravier, répartis sur 11 secteurs." },
  { category: "Courses étrangères", difficulty: "Moyen", question: "Qui a gagné le Tour de Turquie 2026 ?", options: ["Sebastian Berwick", "Derek Gee", "Filippo Conca", "Jonas Vingegaard"], answer: 0, explanation: "L'Australien Sebastian Berwick (Tudor Pro Cycling), avec deux victoires d'étape de montagne." },
  { category: "Histoire", difficulty: "Expert", question: "Quel coureur a remporté cinq Tours de France d'affilée ?", options: ["Jacques Anquetil", "Bernard Hinault", "Miguel Indurain", "Chris Froome"], answer: 2, explanation: "Miguel Indurain, de 1991 à 1995. Anquetil a gagné cinq Tours mais par deux séries (1957, puis 1961-64)." },
];
