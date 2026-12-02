import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { formaterPrix } from '../format';
import { chiffres, couleurs } from '../theme';
import BoutonPrincipal from './BoutonPrincipal';

// Carte vedette noire : total du mois + deux actions en pilules blanches.
// Le montant peut être masqué (utile quand quelqu'un regarde l'écran).
export default function CarteTotal({ total, nombre, onAjouter, repartitionOuverte, onRepartition }) {
  const [masque, setMasque] = useState(false);
  const montant = masque ? '••••••' : formaterPrix(total).replace(' GNF', '');

  return (
    <View style={styles.carte}>
      <View style={styles.haut}>
        <Text style={styles.libelle}>Total du mois</Text>
        <Pressable
          onPress={() => setMasque((m) => !m)}
          style={styles.boutonMasquer}
          accessibilityRole="button"
          accessibilityLabel={masque ? 'Afficher le montant' : 'Masquer le montant'}
        >
          <Text style={styles.masquerTexte}>{masque ? 'Afficher' : 'Masquer'}</Text>
        </Pressable>
      </View>

      <View
        style={styles.ligneMontant}
        accessible
        accessibilityLabel={
          masque ? 'Montant masqué' : `Total du mois : ${formaterPrix(total)}, soit ${formaterPrix(total * 12)} par an`
        }
      >
        <Text style={styles.montant} adjustsFontSizeToFit numberOfLines={1}>
          {montant}
        </Text>
        <Text style={styles.devise}>GNF</Text>
      </View>
      <Text style={styles.sousLigne}>
        {nombre} abonnement{nombre > 1 ? 's' : ''}
        {!masque && nombre > 0 ? ` · ${formaterPrix(total * 12)} par an` : ''}
      </Text>

      <View style={styles.actions}>
        <BoutonPrincipal
          variante="clair"
          petit
          libelle="＋ Ajouter"
          accessibilityLabel="Ajouter un abonnement"
          onPress={onAjouter}
          style={styles.action}
        />
        {nombre > 0 && (
          <BoutonPrincipal
            variante="clair"
            petit
            libelle={repartitionOuverte ? 'Masquer la répartition' : 'Répartition'}
            onPress={onRepartition}
            style={styles.action}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  carte: {
    backgroundColor: couleurs.primaire,
    borderRadius: 28,
    padding: 22,
    marginBottom: 16,
  },
  haut: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  libelle: {
    color: couleurs.primaireClair,
    fontSize: 14,
  },
  boutonMasquer: {
    minHeight: 44,
    justifyContent: 'center',
    paddingLeft: 12,
  },
  masquerTexte: {
    color: couleurs.primaireClair,
    fontSize: 13,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  ligneMontant: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  montant: {
    color: couleurs.blanc,
    fontSize: 40,
    fontWeight: '800',
    letterSpacing: -1,
    flexShrink: 1,
    ...chiffres,
  },
  devise: {
    color: couleurs.primaireClair,
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 8,
    marginBottom: 8,
  },
  sousLigne: {
    color: couleurs.primaireClair,
    fontSize: 14,
    marginTop: 2,
    ...chiffres,
  },
  actions: {
    flexDirection: 'row',
    marginTop: 18,
    marginHorizontal: -5,
  },
  action: {
    flex: 1,
    marginHorizontal: 5,
  },
});
