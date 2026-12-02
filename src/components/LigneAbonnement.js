import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { trouverCategorie } from '../categories';
import { formaterDelai, joursAvantPrelevement } from '../dates';
import { formaterPrix } from '../format';
import { trouverMoyenPaiement } from '../paiements';
import { equivalentMensuel, estMensuel, trouverPeriodicite } from '../periodicites';
import { chiffres, couleurs } from '../theme';
import IconeCategorie from './IconeCategorie';

// Une ligne de la liste. Un seul geste : toucher pour ouvrir la fiche
// (modifier ou supprimer). Pas de geste caché, plus simple et plus accessible.
// memo : la ligne n'est redessinée que si ses props changent (performance de la FlatList).
function LigneAbonnement({ abonnement, onOuvrir }) {
  const cat = trouverCategorie(abonnement.categorie);
  const periode = trouverPeriodicite(abonnement.periodicite);
  const moyen = trouverMoyenPaiement(abonnement.paiement);
  const delai = joursAvantPrelevement(abonnement.jour);
  const bientot = delai !== null && delai <= 3;

  const details = [cat.label, moyen?.label].filter(Boolean).join(' · ');
  const echeance = delai !== null ? `Prélevé le ${abonnement.jour}, ${formaterDelai(delai)}` : '';

  return (
    <Pressable
      style={({ pressed }) => [styles.ligne, pressed && styles.ligneAppuyee]}
      onPress={() => onOuvrir(abonnement)}
      accessibilityRole="button"
      accessibilityLabel={`${abonnement.nom}, ${formaterPrix(abonnement.prix)} ${periode.suffixe}, ${details}${echeance ? `, ${echeance}` : ''}`}
      accessibilityHint="Ouvre la fiche pour modifier ou supprimer"
    >
      <IconeCategorie categorie={cat} taille={44} />

      <View style={styles.milieu}>
        <Text style={styles.nom} numberOfLines={1}>
          {abonnement.nom}
        </Text>
        <Text style={styles.details} numberOfLines={1}>
          {details}
        </Text>
        {delai !== null && (
          <Text style={[styles.echeance, bientot && styles.echeanceBientot]}>
            {bientot ? '⚠ ' : ''}
            {echeance}
          </Text>
        )}
      </View>

      <View style={styles.droite}>
        <Text style={styles.prix}>{formaterPrix(abonnement.prix)}</Text>
        <Text style={styles.periode}>{periode.suffixe}</Text>
        {!estMensuel(abonnement) && (
          <Text style={styles.periode}>≈ {formaterPrix(equivalentMensuel(abonnement))} / mois</Text>
        )}
      </View>

      <Text style={styles.chevron} importantForAccessibility="no">
        ›
      </Text>
    </Pressable>
  );
}

export default memo(LigneAbonnement);

const styles = StyleSheet.create({
  ligne: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 76,
    backgroundColor: couleurs.carte,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    borderRadius: 18,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 10,
  },
  ligneAppuyee: {
    backgroundColor: couleurs.carteHaute,
    transform: [{ scale: 0.99 }],
  },
  milieu: {
    flex: 1,
    marginLeft: 12,
  },
  nom: {
    fontSize: 17,
    fontWeight: '600',
    color: couleurs.texte,
  },
  details: {
    fontSize: 14,
    color: couleurs.texteSecondaire,
    marginTop: 2,
  },
  echeance: {
    fontSize: 13,
    color: couleurs.texteSecondaire,
    marginTop: 4,
  },
  echeanceBientot: {
    color: couleurs.alerte,
    fontWeight: '700',
  },
  droite: {
    alignItems: 'flex-end',
    marginLeft: 8,
  },
  prix: {
    fontSize: 16,
    fontWeight: '800',
    color: couleurs.texte,
    ...chiffres,
  },
  periode: {
    fontSize: 13,
    color: couleurs.texteSecondaire,
    marginTop: 2,
  },
  chevron: {
    fontSize: 24,
    color: couleurs.texteSecondaire,
    marginLeft: 8,
  },
});
