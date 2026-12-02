import { equivalentMensuel } from './periodicites';

// Une icône par catégorie (dessins simples, pas de logos de marques, cf. README).
export const CATEGORIES = [
  // couleur = celle de l'icône, reprise dans les barres de répartition.
  { id: 'streaming', label: 'Streaming', couleur: '#E5484D', image: require('../assets/categories/streaming.png') },
  { id: 'musique', label: 'Musique', couleur: '#30A46C', image: require('../assets/categories/musique.png') },
  { id: 'telephone', label: 'Téléphone', couleur: '#8E4EC6', image: require('../assets/categories/telephone.png') },
  { id: 'internet', label: 'Internet', couleur: '#0090FF', image: require('../assets/categories/internet.png') },
  { id: 'autre', label: 'Autre', couleur: '#7C7F87', image: require('../assets/categories/autre.png') },
];

// Catégorie d'un abonnement ; "Autre" si l'id est inconnu.
export function trouverCategorie(id) {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[CATEGORIES.length - 1];
}

// Coût mensuel par catégorie, de la plus chère à la moins chère (catégories vides ignorées).
export function calculerTotauxParCategorie(abonnements) {
  return CATEGORIES.map((c) => {
    const liste = abonnements.filter((a) => a.categorie === c.id);
    return {
      ...c,
      nombre: liste.length,
      montant: liste.reduce((somme, a) => somme + equivalentMensuel(a), 0),
    };
  })
    .filter((c) => c.nombre > 0)
    .sort((a, b) => b.montant - a.montant);
}
