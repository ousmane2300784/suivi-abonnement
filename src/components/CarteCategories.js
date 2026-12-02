import { StyleSheet, Text, View } from 'react-native';
import { formaterPrix } from '../format';
import { couleurs } from '../theme';
import IconeCategorie from './IconeCategorie';

// Répartition du coût mensuel par catégorie : montant, part en % et barre.
// Affichée seulement quand on touche « Répartition » sur la carte noire.
export default function CarteCategories({ totaux, total, ouverte }) {
  if (!ouverte || totaux.length === 0) return null;

  return (
    <View style={styles.carte}>
      <View style={styles.entetePliable}>
        <Text style={styles.titre} accessibilityRole="header">
          Répartition par catégorie
        </Text>
      </View>
      <Text style={styles.explication}>
        Part de chaque catégorie dans ton total du mois.
      </Text>
      {totaux.map((c) => {
        const part = total > 0 ? Math.round((c.montant / total) * 100) : 0;
        return (
          <View key={c.id} style={styles.ligne}>
            <View style={styles.entete}>
              <IconeCategorie categorie={c} taille={22} />
              <Text style={styles.nom}>
                {c.label} <Text style={styles.nombre}>({c.nombre})</Text>
              </Text>
              <Text style={styles.montant}>
                {formaterPrix(c.montant)} · {part} %
              </Text>
            </View>
            <View style={styles.barreFond}>
              <View style={[styles.barre, { width: `${part}%`, backgroundColor: c.couleur }]} />
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  carte: {
    backgroundColor: couleurs.carte,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 4,
    marginBottom: 20,
  },
  entetePliable: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  titre: {
    fontSize: 16,
    fontWeight: '600',
    color: couleurs.texte,
  },
  fleche: {
    fontSize: 18,
    color: couleurs.primaire,
  },
  explication: {
    fontSize: 14,
    color: couleurs.texteSecondaire,
    marginBottom: 12,
  },
  ligne: {
    marginBottom: 12,
  },
  entete: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  nom: {
    fontSize: 15,
    color: couleurs.texte,
    flex: 1,
    marginLeft: 8,
  },
  nombre: {
    color: couleurs.texteSecondaire,
    fontSize: 13,
  },
  montant: {
    fontSize: 14,
    fontWeight: '600',
    color: couleurs.texte,
    marginLeft: 8,
  },
  barreFond: {
    height: 10,
    borderRadius: 5,
    backgroundColor: couleurs.barreFond,
    overflow: 'hidden',
  },
  barre: {
    height: 10,
    borderRadius: 5,
  },
});
