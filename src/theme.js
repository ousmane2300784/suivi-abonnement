// Thème clair « noir et blanc » minimaliste.
// Les icônes de catégories sont les seules touches de couleur.
// Contrastes : texte ≈ 18:1, texte secondaire ≈ 5:1 sur blanc (minimum recommandé : 4,5:1).
export const couleurs = {
  fond: '#F2F2F4', // gris très clair de l'écran
  carte: '#FFFFFF',
  carteHaute: '#F6F6F8', // champs, zones dans une carte
  primaire: '#111114', // noir : carte vedette, boutons, sélection
  primaireClair: 'rgba(255,255,255,0.68)', // texte secondaire sur fond noir
  texte: '#111114',
  texteSecondaire: '#6B6B76',
  bordure: '#E4E4EA',
  champ: '#F6F6F8',
  barreFond: '#E6E6EC',
  accentFond: '#E3ECFF', // badge bleu pâle
  accentTexte: '#2448B8',
  danger: '#D93843',
  dangerFond: '#FDECEC',
  alerte: '#B45309',
  alerteFond: '#FFF1DC',
  blanc: '#FFFFFF',
};

// Chiffres à largeur fixe : les montants ne « sautent » pas quand ils changent.
export const chiffres = { fontVariant: ['tabular-nums'] };

// Petit libellé gris au-dessus d'une valeur (« Montant », « Prochain »…).
export const libelle = {
  fontSize: 12,
  color: couleurs.texteSecondaire,
  marginBottom: 2,
};
