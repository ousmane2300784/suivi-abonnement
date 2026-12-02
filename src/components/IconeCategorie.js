import { Image } from 'react-native';

// Icône (composant Image) d'une catégorie d'abonnement.
export default function IconeCategorie({ categorie, taille = 40 }) {
  return (
    <Image
      source={categorie.image}
      style={{ width: taille, height: taille, borderRadius: taille * 0.25 }}
      accessibilityLabel={`Catégorie ${categorie.label}`}
      accessibilityRole="image"
    />
  );
}
