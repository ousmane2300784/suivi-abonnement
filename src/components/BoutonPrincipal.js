import { Pressable, StyleSheet, Text } from 'react-native';
import { couleurs } from '../theme';

// Bouton principal : pilule noire, texte blanc.
// variante="clair" : pilule blanche, texte noir (sur la carte noire).
export default function BoutonPrincipal({
  libelle,
  onPress,
  accessibilityLabel,
  style,
  variante = 'sombre',
  petit = false,
}) {
  const clair = variante === 'clair';
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? libelle}
      style={({ pressed }) => [
        styles.bouton,
        petit && styles.petit,
        clair ? styles.clair : styles.sombre,
        style,
        pressed && styles.appuye,
      ]}
    >
      <Text style={[styles.texte, petit && styles.textePetit, clair && styles.texteClair]}>
        {libelle}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bouton: {
    minHeight: 56,
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 22,
  },
  petit: {
    minHeight: 48,
    paddingHorizontal: 16,
  },
  sombre: {
    backgroundColor: couleurs.primaire,
  },
  clair: {
    backgroundColor: couleurs.blanc,
  },
  appuye: {
    transform: [{ scale: 0.97 }],
    opacity: 0.85,
  },
  texte: {
    color: couleurs.blanc,
    fontSize: 16,
    fontWeight: '700',
  },
  textePetit: {
    fontSize: 15,
  },
  texteClair: {
    color: couleurs.texte,
  },
});
