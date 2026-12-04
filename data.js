// =====================================================================
//  TES DONNÉES — c'est le seul fichier à modifier pour mettre le site à jour.
//  Laisse "" ou null quand tu n'as pas l'info : le site s'adapte.
// =====================================================================

const PROFIL = {
  pseudo: "Spleen",
  avatar: "icon.jpg",              // mets une image "avatar.png" dans le dossier site, ou un lien vers une image
  pays: "France",                // ex "France"
  drapeau: "🇫🇷",             // ex "🇫🇷"
  genre: "She/Her",               // ex "Homme", "Femme", "Non-binaire"…
  age: 21,               // ex 17
  joueDepuis: "2025",          // ex "2019"
  bio: "",                 // une ou deux phrases sur toi
  idJoueurGD: "",          // ton Player ID GD
  youtube: "https://www.youtube.com/@Spleen_w",             // lien de ta chaîne
  twitch: "https://www.twitch.tv/spleenettew",
  discord: "Spleen_w",             // ton pseudo Discord
  stats: { stars: null, moons: null, userCoins: null, secretCoins: null, demons: null },
  setupActuel: "Wooting 80HE · Minifire MFG25XIPRO",
  hz: 300,                // fréquence de ton écran, ex 240
};

// Nombre de niveaux sur l'AREDL (sert au calcul de l'indice d'attempts)
const AREDL_TOTAL = 1638;

// ---------------------------------------------------------------------
//  MES DEMONS
//  rang/points/tier/edel : copiés depuis l'AREDL, GDDL et EDEL
//  date : AAAA-MM-JJ · enjoy : ta note /10
//  video : lien YouTube de ta completion (la miniature s'affiche toute seule)
//  runs : tes meilleures runs avant le beat, ex "45-100, 12-100, 94%"
//  setup : clavier/écran/Hz utilisés · heures : temps passé
// ---------------------------------------------------------------------
const DEMONS = [
  { nom: "Acu", idNiveau: 61079355, rang: 1632, points: 1.2, tier: 20.3, edel: 75.4, date: "2025-07-08", attempts: 24145, enjoy: 7.0, version: "2.1", tags: ["Long", "Clicksync", "Fast-Paced", "Timings", "Flow", "Overall"],
    video: "", createur: "", heures: null, runs: "", setup: "", notes: "" },
  { nom: "Prismatic", idNiveau: 107341811, rang: 1601, points: 2.1, tier: 20.3, edel: 59.2, date: "2025-10-08", attempts: 25287, enjoy: 6.5, version: "2.2", tags: ["XL", "Chokepoints", "Timings", "Spider", "Duals", "Wave", "Nerve Control"],
    video: "", createur: "", heures: null, runs: "", setup: "", notes: "" },
  { nom: "Bloodbath", idNiveau: 10565740, rang: 873, points: 36.7, tier: 24.0, edel: 54.4, date: "2025-10-19", attempts: 39680, enjoy: 7.5, version: "1.9", tags: ["Long", "Timings", "Chokepoints", "Nerve Control", "Ship"],
    video: "", createur: "", heures: null, runs: "", setup: "", notes: "" },
  { nom: "Carcano", idNiveau: 64148732, rang: 827, points: 40.2, tier: 24.7, edel: 65.4, date: "2025-12-04", attempts: 60000, enjoy: 10.0, version: "2.1", tags: ["Long", "Fast-Paced", "Timings", "High CPS", "Cube", "Ship", "Overall"],
    video: "", createur: "", heures: null, runs: "", setup: "", notes: "" },
  { nom: "Bang Gang (2p)", idNiveau: 56916170, rang: 1612, points: 1.8, tier: 20.3, edel: 61.8, date: "2026-04-07", attempts: 3666, enjoy: 7.0, version: "2.1", tags: ["Long", "Fast-Paced", "Learny", "Bossfight", "Cube", "Overall"],
    video: "", createur: "", heures: null, runs: "", setup: "", notes: "" },
  { nom: "Sakupen Hell", idNiveau: 23262780, rang: 798, points: 42.6, tier: 24.8, edel: 40.5, date: "2026-04-07", attempts: 21758, enjoy: 0.0, version: "2.0", tags: ["Medium", "Fast-Paced", "Chokepoints", "Unbalanced", "UFO", "Wave"],
    video: "", createur: "", heures: null, runs: "", setup: "", notes: "" },
  { nom: "Lateral Myst", idNiveau: 63959337, rang: 489, points: 79.1, tier: 27.0, edel: 60.6, date: "2026-04-17", attempts: 17675, enjoy: 5.0, version: "2.1", tags: ["Long", "Timings", "Slow-Paced", "Ship"],
    video: "", createur: "", heures: null, runs: "", setup: "", notes: "" },
  { nom: "Precipitance", idNiveau: 60197839, rang: 1635, points: 1.1, tier: 20.5, edel: 70.0, date: "2026-05-22", attempts: 9863, enjoy: 5.0, version: "2.1", tags: ["Long", "Clicksync", "Fast-Paced", "Timings", "Flow", "Overall"],
    video: "", createur: "", heures: null, runs: "", setup: "", notes: "" },
  { nom: "Azurite (Sillow)", idNiveau: 62214792, rang: 1572, points: 3.0, tier: 20.8, edel: 55.7, date: "2026-06-07", attempts: 7643, enjoy: 5.0, version: "2.1", tags: ["Long", "Fast-Paced", "Timings", "Ship", "Wave"],
    video: "", createur: "", heures: null, runs: "", setup: "", notes: "" },
  { nom: "Cataclysm", idNiveau: 3979721, rang: 1537, points: 4.2, tier: 20.9, edel: 49.8, date: "2025-10-26", attempts: 4718, enjoy: 3.0, version: "2.0", tags: ["Long", "Chokepoints", "Unbalanced", "Ship", "Wave", "Overall"],
    video: "", createur: "", heures: null, runs: "", setup: "", notes: "" },
  { nom: "Cupid", idNiveau: 95757926, rang: 1184, points: 18.2, tier: 22.0, edel: 75.6, date: "2025-12-13", attempts: 12409, enjoy: 4.0, version: "2.1", tags: ["Long", "Fast-Paced", "Timings", "Flow", "Cube", "Overall"],
    video: "", createur: "", heures: null, runs: "", setup: "", notes: "" },
  { nom: "FISH FISH GODMODE", idNiveau: 89807521, rang: 1459, points: 6.8, tier: 21.0, edel: 62.0, date: "2025-12-18", attempts: 9038, enjoy: 4.0, version: "2.1", tags: ["Long", "Fast-Paced", "Timings", "Chokepoints", "Ship", "Overall"],
    video: "", createur: "", heures: null, runs: "", setup: "", notes: "" },
  { nom: "Sweater Weather", idNiveau: 81148582, rang: 1630, points: 1.2, tier: 20.4, edel: 63.5, date: "2026-03-25", attempts: 6274, enjoy: 2.0, version: "2.1", tags: ["Long", "NONG", "Clicksync", "Timings", "Chokepoints", "Ship"],
    video: "", createur: "", heures: null, runs: "", setup: "", notes: "" },
  { nom: "Through the decay", idNiveau: 114933189, rang: 1634, points: 1.1, tier: 20.1, edel: 56.7, date: "2026-03-26", attempts: 10000, enjoy: 1.0, version: "2.2", tags: ["Long", "Timings", "Unbalanced", "Slow-Paced", "Cube", "Spider"],
    video: "", createur: "", heures: null, runs: "", setup: "", notes: "" },
  { nom: "DARKENED", idNiveau: 66085306, rang: 769, points: 45.1, tier: 25.2, edel: 65.8, date: "2026-04-20", attempts: 14000, enjoy: 0.0, version: "2.1", tags: ["Long", "Timings", "Chokepoints", "Slow-Paced", "Wave", "Overall"],
    video: "", createur: "", heures: null, runs: "", setup: "", notes: "" },
  { nom: "Crowd control", idNiveau: 69491632, rang: 1362, points: 10.5, tier: 21.7, edel: 70.0, date: "2026-08-11", attempts: 6574, enjoy: 6.0, version: "2.1", tags: ["Long", "Fast-Paced", "Timings", "Cube", "Ship", "Wave", "Overall"],
    video: "", createur: "", heures: null, runs: "", setup: "", notes: "" },
  { nom: "BRUTAL", idNiveau: 138356396, rang: 1615, points: 1.7, tier: 21.1, edel: 72.4, date: "2026-08-22", attempts: 11243, enjoy: 2.0, version: "2.2", tags: ["Medium", "NONG", "Chokepoints", "High CPS", "Flow", "Ship", "Wave"],
    video: "", createur: "", heures: null, runs: "", setup: "", notes: "" },
  { nom: "rauchkammer", idNiveau: 146399247, rang: 1637, points: 1.0, tier: 19.9, edel: 47.6, date: "2026-08-28", attempts: 9544, enjoy: 3.0, version: "2.2", tags: ["Medium", "Chokepoints", "Unbalanced", "High CPS", "Ship", "Wave"],
    video: "", createur: "", heures: null, runs: "", setup: "", notes: "" },
  { nom: "Cognition", idNiveau: 57600307, rang: 209, points: 159.2, tier: 33.0, edel: 76.1, date: "2026-10-09", attempts: 144543, enjoy: 7.0, version: "2.1", tags: ["Long", "NONG", "Fast-Paced", "Timings", "Learny", "Flow", "Cube", "Overall"],
    video: "", createur: "", heures: null, runs: "", setup: "", notes: "" },
  { nom: "Allegiance", idNiveau: 20761188, rang: 1406, points: 8.8, tier: 21.2, edel: 63.4, date: "2026-11-11", attempts: 4936, enjoy: 3.0, version: "2.0", tags: ["Long", "Timings", "Chokepoints", "Unbalanced", "Overall"],
    video: "", createur: "", heures: null, runs: "", setup: "", notes: "" },
  { nom: "Volume", idNiveau: 48020496, rang: 1291, points: 13.3, tier: 21.7, edel: 61.2, date: "2026-11-18", attempts: 4481, enjoy: 8.0, version: "2.1", tags: ["Long", "Timings", "Chokepoints", "Unbalanced", "Ship", "Wave"],
    video: "", createur: "", heures: null, runs: "", setup: "", notes: "" },
  { nom: "Moment", idNiveau: 68848817, rang: 866, points: 37.2, tier: 24.0, edel: 75.7, date: "2026-05-01", attempts: 16851, enjoy: 3.0, version: "2.1", tags: ["Long", "NONG", "Fast-Paced", "Chokepoints", "Unbalanced", "Learny", "Flow", "Ship", "Wave"],
    video: "", createur: "", heures: null, runs: "", setup: "", notes: "" },
  { nom: "Gravity", idNiveau: 77008332, rang: 872, points: 36.8, tier: 23.9, edel: 84.4, date: "2026-05-16", attempts: 10922, enjoy: 8.0, version: "2.1", tags: ["Long", "NONG", "Clicksync", "Fast-Paced", "Learny", "Flow", "Ship", "Wave"],
    video: "", createur: "", heures: null, runs: "", setup: "", notes: "" },
];

// ---------------------------------------------------------------------
//  EN COURS : les niveaux que tu grind en ce moment
//  best = meilleur % depuis 0, runs = meilleures runs depuis un start pos
// ---------------------------------------------------------------------
const EN_COURS = [
  { nom: "Oblivion", rang: "125", points: "??", tier: "??", best: "24%", runs: "43-100", attempts: 30000, debut: "", video: "",
    tags: ["Overall"] },
  // { nom: "Nom du niveau", rang: 150, best: 42, runs: "30-100, 55-100", attempts: 20000 },
];

// ---------------------------------------------------------------------
//  OBJECTIFS
// ---------------------------------------------------------------------
const OBJECTIFS = [{ nom: "Etre top 1 france", rang: "1", note: "" }
  // { nom: "Prochain hardest", rang: 120, note: "pourquoi celui-là" },
];

// ---------------------------------------------------------------------
//  FRISE : événements perso à ajouter à la frise chronologique
//  (les nouveaux hardests et les paliers d'extremes sont calculés tout seuls)
//  date : AAAA-MM-JJ · emoji : optionnel
// ---------------------------------------------------------------------
const EVENEMENTS = [
  // { date: "2025-01-15", emoji: "🎮", titre: "Premier insane demon", texte: "Le début de tout" },
  // { date: "2026-03-01", emoji: "⌨️", titre: "Passage au Wooting 80HE", texte: "" },
];

// ---------------------------------------------------------------------
//  MES MINIAS (onglet Minias)
//  titre : nom de la minia / de la vidéo
//  pour  : pour qui tu l'as faite (pseudo du youtubeur)
//  image : ta minia, ex "minias/ma-minia.png" (mets le fichier dans le dossier site/minias)
//          si tu laisses "", la miniature YouTube de la vidéo est utilisée à la place
//  video : lien YouTube de la vidéo liée
//  date  : AAAA-MM-JJ (optionnel) · notes : petit texte (optionnel)
// ---------------------------------------------------------------------
const MINIAS = [
  { titre: "Cognition", pour: "Spleen_w", image: "minias/cog.png", video: "https://youtu.be/gBZMadeCTBw?si=bczzNqnO_Jfg3dgv", date: "2026-09-10", notes: "" },
  { titre: "Climax", pour: "Personne", image: "minias/climax.png", video: "", date: "2026-09-07", notes: "pour mentrainer" },
  { titre: "Ordinary", pour: "VFeesty", image: "minias/ordinary.png", video: "https://youtu.be/mgmIphUyzbc?si=AEYVTAm_d75qV_8W", date: "2026-05-08", notes: "" },
  // { titre: "Beat de Cognition", pour: "Spleen_w", image: "minias/cognition.png", video: "https://youtu.be/XXXXXXXXXXX", date: "2026-10-12", notes: "" },
];

// ---------------------------------------------------------------------
//  LIENS UTILES (affichés dans l'onglet Outils)
// ---------------------------------------------------------------------
const LIENS = [
  { nom: "AREDL", url: "https://aredl.net", desc: "All Rated Extreme Demons List" },
  { nom: "GDDL", url: "https://gdladder.com", desc: "Geometry Dash Demon Ladder (tiers)" },
  { nom: "Pointercrate", url: "https://pointercrate.com", desc: "La Demonlist officielle" },
  { nom: "GDBrowser", url: "https://gdbrowser.com", desc: "Chercher un niveau ou un profil" },
];

// ---------------------------------------------------------------------
//  MATÉRIEL
// ---------------------------------------------------------------------
const CLAVIERS = [
  { nom: "80HE", marque: "Wooting", format: "80%", confort: 10, perf: 10, software: 10, prixPerf: 8, avis: "Un tres bon clavier dans bcp de domaines differents" },
  { nom: "sayodevice", marque: "sayodevice", format: "3 keys", confort: 5, perf: 9, software: 6, prixPerf: 10, avis: "meilleur pour debuter" },
  { nom: "ACE 68 Turbo", marque: "MCHOSE", format: "65%", confort: 5, perf: 9, software: 6, prixPerf: 9, avis: "Tres douloureux et bruyant eu quelques soucis de double clics" },
  { nom: "UwU", marque: "Wooting", format: "3 keys", confort: 7, perf: 7, software: 10, prixPerf: 5, avis: "confort mais trop cher je trouve" },
  { nom: "AK820MAX HE", marque: "AJAZZ", format: "75%", confort: 8, perf: 5, software: 3, prixPerf: 7, avis: "Pour ceux qui veulent absolument un clavier a pas cher" },
];
const AVIS_CLAVIERS = "selon moi pour commencer un sayo et puis direct passer a un 80HE quand vous avez l argent";

const ECRANS = [
  { nom: "MFG25XIPRO", marque: "Minifire", dalle: "IPS", confort: 6, perf: 7, prixPerf: 10, avis: "Incroyable rapport qualite prix" },
  { nom: "34 tl", marque: "Acerview", dalle: "CRT", confort: 4, perf: 6, prixPerf: 9, avis: "dechirure decran et grosse conso delec rip" },
];
const AVIS_ECRANS = "Jen ai eu que 2 donc voila";
