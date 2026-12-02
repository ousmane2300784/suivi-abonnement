import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { CATEGORIES } from '../categories';
import { couleurs } from '../theme';

// Recherche par nom (TextInput) + filtre par catégorie (pilules).
// `categoriesPresentes` : ids des catégories qui ont au moins un abonnement.
export default function BarreRecherche({ recherche, onRecherche, filtre, onFiltre, categoriesPresentes }) {
  const options = [
    { id: null, label: 'Toutes' },
    ...CATEGORIES.filter((c) => categoriesPresentes.includes(c.id)),
  ];

  return (
    <View>
      <View style={styles.champ}>
        <Text style={styles.loupe} importantForAccessibility="no">
          ⌕
        </Text>
        <TextInput
          style={styles.saisie}
          placeholder="Rechercher un abonnement"
          placeholderTextColor={couleurs.texteSecondaire}
          value={recherche}
          onChangeText={onRecherche}
          returnKeyType="search"
          accessibilityLabel="Rechercher un abonnement par nom"
        />
        {recherche !== '' && (
          <Pressable
            onPress={() => onRecherche('')}
            style={styles.effacer}
            accessibilityRole="button"
            accessibilityLabel="Effacer la recherche"
          >
            <Text style={styles.effacerTexte}>✕</Text>
          </Pressable>
        )}
      </View>

      {options.length > 2 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtres}
          accessibilityRole="radiogroup"
        >
          {options.map((o) => {
            const actif = filtre === o.id;
            return (
              <Pressable
                key={o.id ?? 'toutes'}
                onPress={() => onFiltre(o.id)}
                style={[styles.filtre, actif && styles.filtreActif]}
                accessibilityRole="radio"
                accessibilityState={{ checked: actif }}
                accessibilityLabel={o.id ? `Filtrer : ${o.label}` : 'Toutes les catégories'}
              >
                <Text style={[styles.filtreTexte, actif && styles.filtreTexteActif]}>{o.label}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  champ: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 52,
    backgroundColor: couleurs.carte,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    borderRadius: 999,
    paddingLeft: 16,
    paddingRight: 6,
  },
  loupe: {
    fontSize: 20,
    color: couleurs.texteSecondaire,
    marginRight: 8,
  },
  saisie: {
    flex: 1,
    fontSize: 16,
    color: couleurs.texte,
    paddingVertical: 12,
  },
  effacer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: couleurs.primaire,
    justifyContent: 'center',
    alignItems: 'center',
  },
  effacerTexte: {
    color: couleurs.blanc,
    fontSize: 16,
    fontWeight: '700',
  },
  filtres: {
    paddingTop: 12,
    paddingBottom: 4,
  },
  filtre: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: couleurs.carte,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    marginRight: 8,
  },
  filtreActif: {
    backgroundColor: couleurs.primaire,
    borderColor: couleurs.primaire,
  },
  filtreTexte: {
    fontSize: 15,
    color: couleurs.texte,
    fontWeight: '600',
  },
  filtreTexteActif: {
    color: couleurs.blanc,
  },
});
