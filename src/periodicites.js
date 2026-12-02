// Périodicité d'un abonnement et conversion en coût mensuel.
// parMois = combien de fois l'abonnement est payé en moyenne par mois.
export const PERIODICITES = [
  { id: 'hebdomadaire', label: 'Semaine', suffixe: '/ semaine', parMois: 52 / 12 },
  { id: 'mensuel', label: 'Mois', suffixe: '/ mois', parMois: 1 },
  { id: 'trimestriel', label: 'Trimestre', suffixe: '/ trimestre', parMois: 1 / 3 },
  { id: 'annuel', label: 'An', suffixe: '/ an', parMois: 1 / 12 },
];

export const PERIODICITE_PAR_DEFAUT = 'mensuel';

// Les abonnements enregistrés avant l'ajout de la périodicité sont mensuels.
export function trouverPeriodicite(id) {
  return (
    PERIODICITES.find((p) => p.id === id) ??
    PERIODICITES.find((p) => p.id === PERIODICITE_PAR_DEFAUT)
  );
}

// Ce que l'abonnement coûte en moyenne par mois.
export function equivalentMensuel(abonnement) {
  return abonnement.prix * trouverPeriodicite(abonnement.periodicite).parMois;
}

export function estMensuel(abonnement) {
  return trouverPeriodicite(abonnement.periodicite).id === 'mensuel';
}
