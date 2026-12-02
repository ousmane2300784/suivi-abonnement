// 125000 -> "125 000 GNF"
export function formaterPrix(montant) {
  const arrondi = Math.round(montant);
  return `${String(arrondi).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} GNF`;
}

// Accepte "15000", "15 000" ou "15,5". Renvoie NaN si la saisie n'est pas un nombre.
export function lirePrix(texte) {
  if (texte.trim() === '') return NaN;
  return Number(texte.replace(/\s/g, '').replace(',', '.'));
}
