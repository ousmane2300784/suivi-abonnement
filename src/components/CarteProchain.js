import { Pressable, StyleSheet, Text, View } from 'react-native';
import { trouverCategorie } from '../categories';
import { formaterDelai, joursAvantPrelevement } from '../dates';
import { formaterPrix } from '../format';
import { trouverMoyenPaiement } from '../paiements';
import { chiffres, couleurs, libelle } from '../theme';
import BarreCycle from './BarreCycle';
import IconeCategorie from './IconeCategorie';

// « Prochain prélèvement » : l'abonnement qui sera payé le plus tôt,
// avec sa barre de progression (comme le suivi d'un colis).
export default function CarteProchain({ abonnement, onOuvrir }) {
  if (!abonnement) return null;
  const cat = trouverCategorie(abonnement.categorie);
  const moyen = trouverMoyenPaiement(abonnement.paiement);
  const delai = joursAvantPrelevement(abonnement.jour);
  const bientot = delai !== null && delai <= 3;

  return (
    <View>
      <Text style={styles.section} accessibilityRole="header">
        Prochain prélèvement
      </Text>
      <Pressable
        onPress={() => onOuvrir(abonnement)}
        style={({ pressed }) => [styles.carte, pressed && styles.appuyee]}
        accessibilityRole="button"
        accessibilityHint="Ouvre la fiche de l'abonnement"
      >
        <View style={styles.haut}>
          <IconeCategorie categorie={cat} taille={40} />
          <View style={styles.titre}>
            <Text style={libelle}>{cat.label}</Text>
            <Text style={styles.nom} numberOfLines={1}>
              {abonnement.nom}
            </Text>
          </View>
          <View style={[styles.badge, bientot && styles.badgeBientot]}>
            <Text style={[styles.badgeTexte, bientot && styles.badgeTexteBientot]}>
              {formaterDelai(delai)}
            </Text>
          </View>
        </View>

        <View style={styles.infos}>
          <View>
            <Text style={libelle}>Montant</Text>
            <Text style={styles.valeur}>{formaterPrix(abonnement.prix)}</Text>
          </View>
          <View style={styles.infoDroite}>
            <Text style={libelle}>Payé avec</Text>
            <Text style={styles.valeur}>{moyen ? moyen.label : '—'}</Text>
          </View>
        </View>

        <BarreCycle jour={abonnement.jour} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    fontSize: 18,
    fontWeight: '700',
    color: couleurs.texte,
    marginBottom: 10,
  },
  carte: {
    backgroundColor: couleurs.carte,
    borderRadius: 24,
    padding: 18,
    marginBottom: 20,
  },
  appuyee: {
    opacity: 0.8,
  },
  haut: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titre: {
    flex: 1,
    marginLeft: 12,
  },
  nom: {
    fontSize: 17,
    fontWeight: '700',
    color: couleurs.texte,
  },
  badge: {
    backgroundColor: couleurs.accentFond,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginLeft: 8,
  },
  badgeBientot: {
    backgroundColor: couleurs.alerteFond,
  },
  badgeTexte: {
    color: couleurs.accentTexte,
    fontSize: 13,
    fontWeight: '700',
  },
  badgeTexteBientot: {
    color: couleurs.alerte,
  },
  infos: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  infoDroite: {
    alignItems: 'flex-end',
  },
  valeur: {
    fontSize: 15,
    fontWeight: '700',
    color: couleurs.texte,
    ...chiffres,
  },
});
