// Calculs autour du jour de prélèvement (1 à 31) d'un abonnement.

function joursDansLeMois(annee, mois) {
  return new Date(annee, mois + 1, 0).getDate();
}

// Nombre de jours avant le prochain prélèvement (0 = aujourd'hui).
// Un jour 31 tombe le dernier jour des mois plus courts.
// Renvoie null si l'abonnement n'a pas de jour de prélèvement.
export function joursAvantPrelevement(jour, aujourdhui = new Date()) {
  if (!jour) return null;

  const debut = new Date(aujourdhui.getFullYear(), aujourdhui.getMonth(), aujourdhui.getDate());
  let annee = debut.getFullYear();
  let mois = debut.getMonth();

  let date = new Date(annee, mois, Math.min(jour, joursDansLeMois(annee, mois)));
  if (date < debut) {
    mois += 1;
    if (mois > 11) {
      mois = 0;
      annee += 1;
    }
    date = new Date(annee, mois, Math.min(jour, joursDansLeMois(annee, mois)));
  }

  return Math.round((date - debut) / (24 * 60 * 60 * 1000));
}

const MOIS_COURTS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];

// Date du prélèvement d'un mois donné (le 31 devient le dernier jour des mois courts).
function datePrelevement(jour, annee, mois) {
  const a = annee + Math.floor(mois / 12);
  const m = ((mois % 12) + 12) % 12;
  return new Date(a, m, Math.min(jour, joursDansLeMois(a, m)));
}

// "5 déc."
export function formaterDateCourte(date) {
  return `${date.getDate()} ${MOIS_COURTS[date.getMonth()]}`;
}

// "Mercredi 2 décembre"
export function formaterDateDuJour(date = new Date()) {
  const jour = JOURS[date.getDay()];
  return `${jour.charAt(0).toUpperCase()}${jour.slice(1)} ${date.getDate()} ${MOIS[date.getMonth()]}`;
}

// Où en est le cycle de paiement : dernier prélèvement, prochain, et avancement (0 à 1).
// Renvoie null si l'abonnement n'a pas de jour de prélèvement.
export function cyclePrelevement(jour, aujourdhui = new Date()) {
  if (!jour) return null;
  const debut = new Date(aujourdhui.getFullYear(), aujourdhui.getMonth(), aujourdhui.getDate());
  const annee = debut.getFullYear();
  const mois = debut.getMonth();

  let prochain = datePrelevement(jour, annee, mois);
  if (prochain < debut) prochain = datePrelevement(jour, annee, mois + 1);
  // Le précédent est un mois avant le prochain.
  const precedent = datePrelevement(jour, prochain.getFullYear(), prochain.getMonth() - 1);

  const duree = prochain - precedent;
  const ecoule = debut - precedent;
  return {
    precedent,
    prochain,
    progression: duree > 0 ? Math.min(1, Math.max(0, ecoule / duree)) : 0,
  };
}

// 0 -> "aujourd'hui", 1 -> "demain", 5 -> "dans 5 jours"
export function formaterDelai(jours) {
  if (jours === 0) return 'aujourd’hui';
  if (jours === 1) return 'demain';
  return `dans ${jours} jours`;
}

// Trie par prochain prélèvement ; les abonnements sans jour vont à la fin.
export function trierParPrelevement(abonnements, aujourdhui = new Date()) {
  return [...abonnements].sort((a, b) => {
    const ja = joursAvantPrelevement(a.jour, aujourdhui);
    const jb = joursAvantPrelevement(b.jour, aujourdhui);
    if (ja === null && jb === null) return 0;
    if (ja === null) return 1;
    if (jb === null) return -1;
    return ja - jb;
  });
}
