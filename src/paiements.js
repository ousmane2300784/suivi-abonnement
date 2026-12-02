// Moyens de paiement courants en Guinée (noms seulement, pas de logos, cf. README).
export const MOYENS_PAIEMENT = [
  { id: 'orange', label: 'Orange Money', couleur: '#FF7900' },
  { id: 'mtn', label: 'MTN MoMo', couleur: '#C79A00' },
  { id: 'carte', label: 'Carte bancaire', couleur: '#2F5BEA' },
  { id: 'especes', label: 'Espèces', couleur: '#30A46C' },
  { id: 'autre', label: 'Autre', couleur: '#7C7F87' },
];

// Moyen de paiement d'un abonnement, ou null s'il n'est pas précisé.
export function trouverMoyenPaiement(id) {
  return MOYENS_PAIEMENT.find((m) => m.id === id) ?? null;
}
