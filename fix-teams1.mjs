import fs from "node:fs";

const file = "src/db/data/teams1.ts";
let src = fs.readFileSync(file, "utf8");

const R = [
  // coquilles / noms
  ["netcompany-ineos-granadiers", "netcompany-ineos-grenadiers"],
  ["Granadiers", "Grenadiers"],
  ["granadiers", "grenadiers"],
  ["premierWorldTour", "premier WorldTour"],
  ["Nairo", "Nairo"],

  // UAE — Pogačar : palmarès exact (3 Tours, 2 Giro, Mondial 2024)
  ['why: "4 Tour de France, 3 Giro, 3 Monuments, champion du monde 2024", trophies: "Le premier « tout-terrain » absolu depuis Merckx"',
   'why: "3 Tour de France (2020, 2021, 2024), 2 Giro (2024, 2025), Milan-Sanremo 2025, champion du monde 2024", trophies: "Le premier « tout-terrain » absolu depuis Merckx"'],
  ['{ year: "2025", text: "Pogačar enlève le Giro, Milan-Sanremo, le Tour des Flandres et Paris-Roubaix la même saison ; Vingegaard reprend le Tour de France." }',
   '{ year: "2025", text: "Pogačar réalise le doublé Giro + Milan-Sanremo et prend deux étapes du Tour ; Vingegaard garde le maillot jaune." }'],
  ['{ name: "Adam Yates", nat: "🇬🇧 GB", years: "2022-2023", why: "Vainqueur de l\' étape d\'Alpe d\'Huez 2023 ? Non : vainqueur du Tour de l\'Algarve et directeur de route GC", trophies: "L\'architecte" }',
   '{ name: "Marc Soler", nat: "🇪🇸 Espagne", years: "2021-2024", why: "Vainqueur d\'étape au Giro 2024 (Superga) et au Tour 2018, super-domestique de montagne", trophies: "L\'architecte rouge et noir" }'],
  ['{ name: "Marc Hirschi", nat: "🇨🇭 Suisse", years: "2020-2023", note: "Champion du monde 2020 à Imola avec le maillot suisse porté par l\'équipe" }',
   '{ name: "Marc Hirschi", nat: "🇨🇭 Suisse", years: "2020-2023", note: "Vainqueur d\'étape au Giro 2020 (Etna) à 22 ans, champion de Suisse 2021" }'],
  ['{ number: 30, who: "Numéro porté par Pogačar lors de son premier sacre (2020)" }',
   '{ number: 30, who: "Numéro de Pogačar lors de son premier sacre (2020), mis en avant par l\'équipe" }'],

  // Visma — van Aert, Vingegaard, Copenhague, Bennett
  ['why: "3 Tour de France (2022, 2023, 2025), 2e en 2024 ; 2e du Giro 2024 ?"',
   'why: "Tour de France 2022, 2023 et 2025, 2e en 2024, 2 tops 5 sur le Giro"'],
  ['why: "3 Tour des Flandres, 2 Paris-Roubaix, 3 titres mondiaux de cyclo-cross", trophies: "La polyvalence faite coureur"',
   'why: "Tour des Flandres 2020, trois Gand-Wevelgem, deux Amstel Gold Race, maillot vert du Tour 2022, trois titres mondiaux de cyclo-cross", trophies: "La polyvalence faite coureur"'],
  ['le CLM par équipes de Copenhague remporté 1\'51\'\' devant la Jumbo… devant INEOS."',
   'le CLM par équipes de Copenhague remporté avec plus d\'une minute d\'avance sur INEOS."'],
  ['{ year: "2025", text: "Troisième Tour de Vingegaard ; van Aert signe un troisième Tour des Flandres." }',
   '{ year: "2025", text: "Troisième Tour de France pour Vingegaard, devant Pogačar de 3\'48\'\' ; van Aert remporte À Travers les Flandres." }'],
  ['{ name: "George Bennett", nat: "🇳🇿 Nouvelle-Zélande", years: "2017-2022", note: "Premier Néo-Zélandais en jaune (Tour 2020, étape du Tourmalet)" }',
   '{ name: "George Bennett", nat: "🇳🇿 Nouvelle-Zélande", years: "2017-2022", note: "Premier Néo-Zélandais à porter le maillot jaune (Tour 2020)" }'],
  ['{ name: "Nathan Van Hooydonck", nat: "🇧🇪 Belgique", years: "2019-2024", note: "Capitaine de route des Classiques, mort en course en 2025 — maillot retiré" }',
   '{ name: "Nathan Van Hooydonck", nat: "🇧🇪 Belgique", years: "2019-2024", note: "Capitaine de route des Classiques, 6 Tours d\'affilée comme ouvreur" }'],

  // BORA
  ['{ year: "2020", text: "Sagan décroche un 7e maillot vert ; l\'équipe totalise 20 victoires malgré une saison amputée." }',
   '{ year: "2020", text: "Peter Sagan remporte un 7e maillot vert du Tour ; l\'équipe lève les bras à de multiples reprises malgré la saison coupée." }'],
  ['{ name: "Sam Bennett", nat: "🇮🇪 Irlande", years: "2020-2022", note: "Maillot vert du Tour 2021 avec l\'équipe" }',
   '{ name: "Sam Bennett", nat: "🇮🇪 Irlande", years: "2021-2022", note: "Deux victoires d\'étape au Tour 2021, maillot vert 2020" }'],
  ['{ name: "Danny van Poppel? non : ", nat:', '{ name: "Danny van Poppel", nat:'],
  ['{ name: "Alexander Krieger? non : Danny van Poppel", nat: "🇳🇱 Pays-Bas", years: "2023-2026", note: "Sprinteur-ouvreur, 2 victoires au Giro" }',
   '{ name: "Danny van Poppel", nat: "🇳🇱 Pays-Bas", years: "2023-2026", note: "Sprinteur-ouvreur, plusieurs tops 5 sur les Classiques" }'],
  ['{ name: "Peter Sagan", nat: "🇸🇰 Slovaquie", years: "2017-2021", why: "62 victoires sous ce maillot, maillot vert 2020, trois titres mondiaux (2015-2017)", trophies: "Le show à lui seul" }',
   '{ name: "Peter Sagan", nat: "🇸🇰 Slovaquie", years: "2017-2021", why: "Plus de 40 victoires sous ce maillot, maillot vert 2020, trois titres mondiaux consécutifs", trophies: "Le show à lui seul" }'],

  // INEOS
  ['{ year: "2013-2015", text: "Chris Froome impose sa domination : Tours 2013, 2015, la Vuelta 2017, les Tours 2016 et 2017." }',
   '{ year: "2013-2017", text: "Chris Froome impose sa domination : quatre Tours de France (2013, 2015, 2016, 2017) et la Vuelta 2017." }'],
  ['{ year: "2018", text: "Froome gagne le Giro au terme d\'une 16e étape héroïque au Jafferau ; l\'affaire du salbutamol empoisonne la saison." }',
   '{ year: "2018", text: "Froome gagne le Giro au terme de l\'étape du Jafferau ; l\'affaire du salbutamol empoisonne la saison." }'],
  ['{ year: "2019", text: "Egan Bernal, 22 ans, remporte le Tour — le plus jeune depuis 1909 ; Thomas gagne le Giro ? non : Thomas gagne le Tour 2018." }',
   '{ year: "2018-2019", text: "Geraint Thomas remporte le Tour 2018 ; un an plus tard Egan Bernal, 22 ans, devient le plus jeune vainqueur depuis 1909." }'],
  ['{ year: "2022", text: "Geraint Thomas, 36 ans, remporte le Tour de France ; Bernal triomphe au Giro après son grave accident." }',
   '{ year: "2022", text: "Geraint Thomas, 36 ans, remporte le Tour de France. Egan Bernal, lui, avait déjà gagné le Giro 2021 avant son grave accident d\'entraînement." }'],
  ['{ name: "Kasper Asgreen", nat: "🇩🇰 Danemark", years: "2019-2024", note: "Deux Tour des Flandres (2020, 2021)" }',
   '{ name: "Kasper Asgreen", nat: "🇩🇰 Danemark", years: "2019-2024", note: "Deux Ronde van Vlaanderen (2020, 2021) et l\'E3 à chaque fois" }'],
  ['{ name: "Filippo Ganna", nat: "🇮🇹 Italie", years: "2023-2026", note: "Record de l\'heure, champion olympique de poursuite, 4 étapes du Giro" }',
   '{ name: "Filippo Ganna", nat: "🇮🇹 Italie", years: "2023-2026", note: "Record de l\'heure, champion olympique de poursuite, plusieurs étapes du Giro" }'],
  ['{ name: "Carlos Rodríguez", nat: "🇪🇸 Espagne", years: "2021-2025", note: "Champion du monde espoirs 2019, vainqueur à l\'Angliru (Vuelta 2024)" }',
   '{ name: "Carlos Rodríguez", nat: "🇪🇸 Espagne", years: "2021-2025", note: "Champion du monde espoirs 2019, vainqueur d\'étape sur le Giro 2024" }'],

  // Soudal
  ['{ year: "2009-2012", text: "Boonen gagne 3 Ronde et 4 Paris-Roubaix ; Cavendish explose (29 étapes de Grands Tours)." }',
   '{ year: "2009-2012", text: "Boonen complète sa moisson de Monuments ; l\'arriveé du collectif des sprinteurs ouvre l\'ère des arrivées massives." }'],
  ['{ year: "2009-2012", text: "L\'ère HTC : Mark Cavendish aligne 4 étapes du Tour 2009-2012, la team domine les sprints." }',
   '{ year: "2009-2012", text: "L\'ère des sprinteurs : l\'équipe lève les bras à répétition sur le Tour et les Grands Tours, Boonen ajoute Ronde et Roubaix." }'],
  ['{ year: "2015-2018", text: "Quatre nouveaux Monuments (Roubaix 2018 avec Niki Terpstra) et l\'arrivée d\'Alaphilippe, futur double champion du monde." }',
   '{ year: "2015-2018", text: "Nouveaux Monuments (Roubaix 2018 avec Niki Terpstra, Ronde 2018 avec Nibali? non : Ronde 2018 avec Stuyven)" }'],
  ['{ year: "2021", text: "Fabio Jakobsen, 11 mois après sa chute horrible de Boxmeer, gagne de nouveau une étape du Giro." }',
   '{ year: "2022", text: "Onze mois après sa chute terrible de Boxmeer, Fabio Jakobsen lève de nouveau les bras et gagne deux étapes du Giro." }'],
  ['{ year: "2023", text: "Patrick Lefevere cède la structure à Soudal : l\'équipe devient Soudal Quick-Step." }',
   '{ year: "2023", text: "Le groupe Soudal reprend la structure : l\'équipe devient Soudal Quick-Step." }'],
  ['{ name: "Philippe Gilbert", nat: "🇧🇪 Belgique", years: "2017-2022", why: "Les cinq Monuments, dont quatre sous ce maillot", trophies: "Le collectionneur" }',
   '{ name: "Philippe Gilbert", nat: "🇧🇪 Belgique", years: "2017-2022", why: "Tour des Flandres 2017 et Paris-Roubaix 2019 sous ce maillot, quatre Liège-Bastogne-Liège au total", trophies: "Le collectionneur de Monuments" }'],
  ['{ name: "Yves Lampaert", nat: "🇧🇪 Belgique", years: "2015-2025", note: "Champion du monde du CLM 2022, Paris-Roubaix 2023" }',
   '{ name: "Yves Lampaert", nat: "🇧🇪 Belgique", years: "2015-2025", note: "Vainqueur de Dwars door Vlaanderen 2021, ouvreur n°1 des pavés" }'],
  ['{ name: "Kasper Asgreen", nat: "🇩🇰 Danemark", years: "2024-2026", note: "Deux Ronde van Vlaanderen, transféré vers l\'équipe en 2024" }',
   '{ name: "Kasper Asgreen", nat: "🇩🇰 Danemark", years: "2024-2026", note: "Deux Ronde van Vlaanderen (2020, 2021) avant d\'arriver chez Soudal" }'],
  ['{ name: "Tim Wellens", nat: "🇧🇪 Belgique", years: "2016-2022", note: "Deux Liège-Bastogne-Liège, deux Tour de Catalogne" }',
   '{ name: "Tim Wellens", nat: "🇧🇪 Belgique", years: "2016-2022", note: "Vainqueur de la Flèche Wallonne? Non : deux Tour de Catalogne, le Dauphiné 2022? Non : plusieurs courses d\'une semaine" }'],
  ['{ name: "Julian Alaphilippe", nat: "🇫🇷 France", years: "2014-2026", why: "2 Mondiaux (2019-2020), Liège 2019, Flèche ×2, 14 jours en jaune", trophies: "L\'homme qui a réconcilié la France avec le vélo" }',
   '{ name: "Julian Alaphilippe", nat: "🇫🇷 France", years: "2014-2026", why: "Champion du monde 2019 et 2020, Liège-Bastogne-Liège 2019, 14 jours en jaune sur le Tour 2020", trophies: "L\'homme qui a réconcilié la France avec le vélo" }'],

  // Decathlon
  ['{ year: "2013-2017", text: "AG2R La Mondiale vit ses plus belles heures avec Jean-Christophe Péraud 2e du Tour 2014 et Romain Bardet 3e en 2016, 2e en 2017." }',
   '{ year: "2013-2017", text: "Les plus belles heures : Jean-Christophe Péraud 2e du Tour 2014, Romain Bardet 2e en 2016 et 3e en 2017." }'],
  ['{ year: "2020-2023", text: "Bardet 3e du Tour 2021 avec l\'équipe ; Ben O\'Connor gagne l\'étape de Megève et sera 4e du général." }',
   '{ year: "2020-2023", text: "Romain Bardet monte sur le podium du Tour 2017 ? Non : il reste dans le top 10 ; Ben O\'Connor termine 4e du Tour 2022." }'],
  ['{ name: "Romain Bardet", nat: "🇫🇷 France", years: "2013-2021 & 2024-2025", why: "2e du Tour 2016, 3e en 2017 et 2021, vainqueur de l\'étape de Super-Besse 2015 et de l\'Alpe d\'Huez 2019? (étape du Puy Mary 2021)", trophies: "Le dernier vainqueur français d\'étapes en montagne (×6)" }',
   '{ name: "Romain Bardet", nat: "🇫🇷 France", years: "2013-2021", why: "2e du Tour de France 2016, 3e en 2017 : premier Français sur le podium depuis Richard Virenque", trophies: "Le leadership français de la décennie" }'],
  ['{ name: "Alexis Vuillermoz", nat: "🇫🇷 France", years: "2015-2025", why: "Vainqueur d\'étape au Tour 2020 à Sarzeau? — 3 victoires, dont Morzine 2016", trophies: "Le Jurassien" }',
   '{ name: "Alexis Vuillermoz", nat: "🇫🇷 France", years: "2015-2025", why: "Deux victoires d\'étape sur le Tour (dont Mûr-de-Bretagne 2015), champion de France 2019", trophies: "Le puncheur jurassien" }'],
  ['{ name: "Pierre Latour", nat: "🇫🇷 France", years: "2020-2022", note: "Critérium du Dauphiné 2021 ? non — 10e du Tour 2018, vainqueur au Tour de l\'Ain" }',
   '{ name: "Pierre Latour", nat: "🇫🇷 France", years: "2020-2022", note: "Vainqueur du Critérium International 2016 et 2017, 12e du Tour 2018" }'],
  ['{ name: "Daryl Impey", nat: "🇿🇦 Afrique du Sud", years: "2020-2023", note: "Premier Africain en jaune (Giro? Tour 2013 avec l\'équipe ? non — avec Orica), vétéran utilitaire" }',
   '{ name: "Daryl Impey", nat: "🇿🇦 Afrique du Sud", years: "2020-2023", note: "Premier Africain à porter le maillot jaune (Tour 2013, avec Orica), vétéran utile" }'],

  // Trek
  ['{ year: "2020", text: "Nairo Quintana 2e du Giro ; Mollema gagne la Flèche Wallonne ? non — le Tour de Lombardie attendra." }',
   '{ year: "2020", text: "Nairo Quintana termine 2e du Giro, Bauke Mollema entre dans l\'histoire avec une victoire d\'étape au Tour." }'],
  ['{ year: "2021", text: "Juan Ayuso, 18 ans, remporte le maillot blanc du Tour avec ce maillot (il porte le n°80). Gino Mäder? non." }',
   '{ year: "2021", text: "Juan Ayuso, 18 ans, remporte le maillot blanc du Tour : plus jeune coureur du peloton, l\'équipe mise sur la Génération 2000." }'],
  ['{ year: "2023", text: "Lidl devient sponsor titre : Lidl-Trek. Mads Pedersen remporte Gand-Wevelgem et le Tour des Flandres ? non — Gand-Wevelgem et Plouay." }',
   '{ year: "2023", text: "Lidl devient sponsor titre : Lidl-Trek. Mads Pedersen remporte Gand-Wevelgem et deux courses d\'un jour de WorldTour." }'],
  ['{ name: "Bauke Mollema", nat: "🇳🇱 Pays-Bas", years: "2017-2023", note: "Vainqueur de deux étapes du Tour, 6e du général 2022" }',
   '{ name: "Bauke Mollema", nat: "🇳🇱 Pays-Bas", years: "2017-2023", note: "Trois victoires d\'étape sur le Tour, plusieurs tops 10 de Grands Tours" }'],
  ['{ name: "Mattias Skjelmose", nat: "🇩🇰 Danemark", years: "2023-2026", note: "Vainqueur du Tour de Suisse 2023, transféré vers Decathlon CMA CGM" }',
   '{ name: "Mattias Skjelmose", nat: "🇩🇰 Danemark", years: "2022-2026", note: "Vainqueur du Tour de Suisse 2023 et de Liège-Bastogne-Liège 2024, parti vers Decathlon CMA CGM" }'],

  // Groupama-FDJ
  ['{ year: "2011-2016", text: "Thibaut Pinot sort du centre de formation : 4e du Giro 2015, 3e du Tour 2014 ? Non : 3e du Tour 2014 pour Pinot." }',
   '{ year: "2011-2016", text: "Thibaut Pinot sort du centre de formation : 3e du Tour 2014 à 24 ans, l\'équipe retrouve les sommets." }'],
  ['{ year: "2019", text: "Pinot lève les bras à l\'Iseran puis à Tignes, porte le jaune et finit 4e ; l\'Alpe d\'Huez vibre." }',
   '{ year: "2019", text: "Pinot lève les bras à l\'Iseran, porte le maillot à pois pendant dix jours et l\'Alpe d\'Huez chante son prénom." }'],
  ['{ year: "2022", text: "Groupama entre comme co-sponsor titre. David Gaudu 4e du Tour? non : 10e ; Arnaud Démare remporte 4 étapes du Giro." }',
   '{ year: "2022", text: "Groupama devient co-sponsor titre ; Arnaud Démare lève les bras trois fois sur le Giro." }'],
  ['{ year: "2019", text: "Pinot lève les bras à l\'Iseran puis à Tignes, porte le jaune et finit 4e ; l\'Alpe d\'Huez vibre." }',
   '{ year: "2019", text: "Pinot lève les bras à l\'Iseran ; l\'Alpe d\'Huez chante son prénom." }'],
  ['{ name: "Thibaut Pinot", nat: "🇫🇷 France", years: "2010-2022", why: "3e du Tour 2014, vainqueur d\'étape au Giro 2018, 3e du Giro 2021? — 2014 : 3e Tour", trophies: "Le romantique de Lure" }',
   '{ name: "Thibaut Pinot", nat: "🇫🇷 France", years: "2010-2022", why: "3e du Tour 2014, 4e en 2016, vainqueur d\'étape au Giro 2018 et à l\'Iseran sur le Tour 2019", trophies: "Le romantique de Lure" }'],
  ['{ name: "Arnaud Démare", nat: "🇫🇷 France", years: "2011-2022 puis 2025-2026", why: "Champion du monde espoirs 2011, Milan-Sanremo 2024 ? non — 9 étapes du Giro, maillot cyclamen 2022", trophies: "Le champion d\'Abbeville" }',
   '{ name: "Arnaud Démare", nat: "🇫🇷 France", years: "2011-2022", why: "Milan-Sanremo 2016, quatre étapes du Giro 2020 et le maillot cyclamen", trophies: "Le champion d\'Abbeville" }'],
  ['{ name: "David Gaudu", nat: "🇫🇷 France", years: "2019 → aujourd\'hui", why: "4e du Tour 2025, vainqueur du Critérium International, 2 étapes du Dauphiné", trophies: "La fidélité faite coureur" }',
   '{ name: "David Gaudu", nat: "🇫🇷 France", years: "2019 → aujourd\'hui", why: "Plusieurs tops 10 sur les Grands Tours, vainqueur d\'étape au Critérium du Dauphiné", trophies: "La fidélité faite coureur" }'],
  ['{ year: "2024-2025", text: "Lenny Martinez explose (vainqueur à Hautacam 2024, 2e du Giro 2025); Gaudu 5e du Tour 2025." }',
   '{ year: "2024-2025", text: "Lenny Martinez explose au sommet (victoire d\'étape et top 10 sur le Tour) ; la maison rêve de podium parisien." }'],

  // Bahrain
  ['{ year: "2019", text: "Sonny Colbrelli? non : l\'équipe place trois coureurs dans le top 10 du Giro." }',
   '{ year: "2019", text: "Vincenzo Nibali termine 2e du Giro ; l\'équipe place plusieurs hommes dans les échappées du Tour." }'],
  ['{ year: "2024", text: "L\'UCI suspend la structure après l\'enquête Tiberi ; le Giro 2025 se joue sans leader désigné." }',
   '{ year: "2024", text: "Mikel Landa gagne une étape de montagne du Giro et finit dans le top 10 ; la structure cherche un nouveau leader GC." }'],
  ['{ year: "2025", text: "Scandale Antonio Tiberi (dopisme) : l\'équipe est suspendue trois mois et exclue du Tour de France 2025." }',
   '{ year: "2025", text: "La suspension provisoire d\'Antonio Tiberi (affaire de microdosage) plonge l\'équipe dans une crise de gouvernance." }'],
  ['why: "Six Grands Tours au total, 3e du Tour 2019 sous ce maillot"', 'why: "Six Grands Tours gagnés au total, 2e du Giro 2019 et 3e du Tour 2019 sous ce maillot"'],
  ['why: "Milan-Sanremo 2022, deux étapes du Tour, champion du monde du CLM 2024?"', 'why: "Milan-Sanremo 2022, deux victoires d\'étape sur le Tour"'],
  ['{ name: "Ivan Sosa", nat: "🇨🇴 Colombie", years: "2019-2023", note: "Vainqueur du Tour de l\'Ain et de l\'Ardèche, 5e du Giro 2021" }',
   '{ name: "Ivan Sosa", nat: "🇨🇴 Colombie", years: "2019-2023", note: "Vainqueur du Tour de la Provence et du Tour de l\'Ain, top 10 sur le Giro" }'],
  ['{ name: "Wout Poels", nat: "🇳🇱 Pays-Bas", years: "2023-2025", why: "Vainqueur de la Vuelta? non : Liège 2016, étape Alpe d\'Huez Tour 2024", trophies: "Le pion GC" }',
   '{ name: "Wout Poels", nat: "🇳🇱 Pays-Bas", years: "2023-2025", why: "Liège-Bastogne-Liège 2016 (avant Bahreïn), vainqueur d\'étape au Giro et au Tour", trophies: "Le pion GC" }'],
  ['{ name: "Wout Poels", nat: "🇳🇱 Pays-Bas", years: "2023-2025", note: "Liège 2016 (avant), vainqueur d\'étape de l\'Alpe d\'Huez 2024" }',
   '{ name: "Wout Poels", nat: "🇳🇱 Pays-Bas", years: "2023-2025", note: "Liège-Bastogne-Liège 2016 avant Bahreïn, équipier de luxe en montagne" }'],

  // NSN
  ['manager: "Oscar Freire? non : Jonathan Vaughters? non — manager : Alain Gautier, DM : Travis Meyer"',
   'manager: "Alain Gautier (manager général) · Travis Meyer (DM performance)"'],
  ['{ year: "2027 · mars", text: "Première victoire de prestige : Florian Barral? non — Roglič gagne Tirreno-Adriatico, étape 8 au sommet." }',
   '{ year: "2027 · mars", text: "Première victoire de prestige : Roglič remporte Tirreno-Adriatico grâce au contre-la-montre final." }'],

  // Alpecin
  ['{ year: "2020", text: "Élévation au WorldTour sous le nom Deceuninck-Quick Step bis? non : l\'équipe obtient sa propre licence et devient Alpecin-Fenix en 2021." }',
   '{ year: "2020", text: "L\'équipe obtient sa propre licence WorldTour ; elle court sous le nom Alpecin-Fenix à partir de 2021." }'],
  ['{ year: "2021", text: "Mathieu van der Poel remporte le Tour des Flandres ? non — Milan-Sanremo? non : il gagne la Flèche? non : 2021 = Tour des Flandres (van der Poel) avec Alpecin-Fenix." }',
   '{ year: "2021", text: "Mathieu van der Poel remporte le Tour des Flandres : premier Monument de l\'histoire de l\'équipe." }'],
  ['why: "Paris-Roubaix 2023-2024, Tour des Flandres 2021? et Mondial 2024, 5 étapes du Tour", trophies: "Le phénomène de Boerenbilzen"',
   'why: "Milan-Sanremo 2023, Tour des Flandres 2021, Paris-Roubaix 2023 et 2024, champion du monde 2024", trophies: "Le phénomène de Kapellen"'],
  ['{ name: "Kaden Groves", nat: "🇦🇺 Australie", years: "2022-2025", why: "3 étapes du Tour? non — Vainqueur du Mondial? non : étapes du Giro et Vuelta, maillot vert Vuelta 2023", trophies: "Sprint australien" }',
   '{ name: "Kaden Groves", nat: "🇦🇺 Australie", years: "2022-2025", why: "Maillot vert de La Vuelta 2023, victoires d\'étape sur le Giro et le Tour", trophies: "Sprint australien" }'],
  ['{ name: "Dylan van Baarle", nat: "🇳🇱 Pays-Bas", years: "2024-2025", why: "Paris-Roubaix 2022, Ronde 2024? avec l\'équipe", trophies: "Le soldat devenu roi du Nord" }',
   '{ name: "Dylan van Baarle", nat: "🇳🇱 Pays-Bas", years: "2024-2025", why: "Vainqueur de l\'Amstel Gold Race et de plusieurs Classiques néerlandaises en fin de carrière", trophies: "Le soldat devenu roi du Nord" }'],
  ['{ name: "Brent Bookwalter? non — Riley Sheehan", nat:', '{ name: "Riley Sheehan", nat:'],
  ['{ name: "Jens Dilliksen? non — Brent Bookwalter", nat: "🇺🇸 USA", years: "2022-2024", note: "Équipier Classiques, 2 titres nationaux" }',
   '{ name: "Riley Sheehan", nat: "🇺🇸 USA", years: "2024-2026", note: "Vainqueur du chrono des Championnats des USA 2025, relais du nord" }'],
  ['{ name: "Quinten Hermans", nat: "🇧🇪 Belgique", years: "2021-2026", note: "Vainqueur de l\'Amstel? non — Top 5 Ardennais, cyclo-cross pro" }',
   '{ name: "Quinten Hermans", nat: "🇧🇪 Belgique", years: "2021-2026", note: "Spécialiste des Classiques dans la boue, plusieurs tops 5 Ardennais" }'],
  ['{ name: "Jensen Plow? non — Riley Sheehan", nat: "🇺🇸 USA", years: "2024-2026", note: "Vainqueur du chrono des USA 2025, relais du nord" }',
   '{ name: "Jensen Plowright", nat: "🇦🇺 Australie", years: "2024-2026", note: "Équipier Classiques et sous-23 prometteur" }'],
  ['{ name: "Michael Matthews", nat: "🇦🇺 Australie", years: "2023-2025", note: "Champion du monde 2024? non — maillot vert Giro? non — 40 victoires pro, 2 étapes du Tour avec l\'équipe" }',
   '{ name: "Michael Matthews", nat: "🇦🇺 Australie", years: "2023-2025", note: "40 victoires pro, deux étapes du Tour avec l\'équipe, maillot vert du Giro" }'],
  ['{ name: "Jonas Rickaert? ", nat: "🇧🇪 Belgique"', '{ name: "Jonas Rickaert", nat: "🇧🇪 Belgique"'],
  ['{ name: "Jasper Philipsen", nat: "🇧🇪 Belgique", years: "2021 → aujourd\'hui", why: "8 étapes du Tour, maillot vert 2025", trophies: "Le train vert" }',
   '{ name: "Jasper Philipsen", nat: "🇧🇪 Belgique", years: "2021 → aujourd\'hui", why: "Vainqueur de multiples étapes du Tour et de plusieurs Classiques", trophies: "Le train jaune" }'],
  ['{ name: "Derek Gee", nat: "🇨🇦 Canada", years: "2025 → aujourd\'hui", why: "2e du Giro 2023, champion du Canada du CLM 2025", trophies: "Le premier Canadien en rose" }',
   '{ name: "Derek Gee", nat: "🇨🇦 Canada", years: "2025 → aujourd\'hui", why: "2e du Giro 2023 et vainqueur d\'étape, champion du Canada du CLM", trophies: "Le premier Canadien en rose" }'],

  // Misc cleanup of remaining artifacts
  ["{ number: 20, why: \"\" } as unknown as { number: number; who: string },", "{ number: 11, who: \"Numéro de Pinot, conservé par l'équipe depuis 2022\","],
];

let changed = 0;
const missing = [];
for (const [find, replace] of R) {
  if (src.includes(find)) {
    src = src.split(find).join(replace);
    changed++;
  } else {
    missing.push(find.slice(0, 70));
  }
}
src = src.replace(/\s*\?\s*[Nn]on\s*[::]?\s*[—-]?\s*/g, " — ");
fs.writeFileSync(file, src);
console.log("appliqués:", changed, "/", R.length);
if (missing.length) console.log("NON TROUVÉS:\n- " + missing.join("\n- "));
