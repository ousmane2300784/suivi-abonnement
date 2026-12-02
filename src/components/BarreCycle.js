import { StyleSheet, Text, View } from 'react-native';
import { cyclePrelevement, formaterDateCourte } from '../dates';
import { couleurs } from '../theme';

// Barre de progression entre le dernier prélèvement et le prochain,
// comme le suivi d'un colis : ● payé ——— ● aujourd'hui ----- ○ prochain.
export default function BarreCycle({ jour }) {
  const cycle = cyclePrelevement(jour);
  if (!cycle) return null;

  const pourcent = Math.round(cycle.progression * 100);

  return (
    <View
      style={styles.conteneur}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={`Cycle de paiement : payé le ${formaterDateCourte(cycle.precedent)}, prochain prélèvement le ${formaterDateCourte(cycle.prochain)}`}
      accessibilityValue={{ min: 0, max: 100, now: pourcent }}
    >
      <View style={styles.piste}>
        <View style={[styles.rempli, { width: `${pourcent}%` }]} />
        <View style={[styles.point, styles.pointPlein, { left: 0 }]} />
        <View style={[styles.point, styles.pointPlein, styles.pointActuel, { left: `${pourcent}%` }]} />
        <View style={[styles.point, styles.pointVide, { right: 0 }]} />
      </View>
      <View style={styles.legendes}>
        <View>
          <Text style={styles.legende}>Payé</Text>
          <Text style={styles.date}>{formaterDateCourte(cycle.precedent)}</Text>
        </View>
        <View style={styles.legendeCentre}>
          <Text style={styles.legende}>Aujourd’hui</Text>
        </View>
        <View style={styles.legendeDroite}>
          <Text style={styles.legende}>Prochain</Text>
          <Text style={styles.date}>{formaterDateCourte(cycle.prochain)}</Text>
        </View>
      </View>
    </View>
  );
}

const TAILLE_POINT = 14;

const styles = StyleSheet.create({
  conteneur: {
    marginTop: 14,
  },
  piste: {
    height: TAILLE_POINT,
    justifyContent: 'center',
    marginHorizontal: TAILLE_POINT / 2,
  },
  rempli: {
    position: 'absolute',
    left: 0,
    height: 4,
    borderRadius: 2,
    backgroundColor: couleurs.primaire,
  },
  point: {
    position: 'absolute',
    width: TAILLE_POINT,
    height: TAILLE_POINT,
    borderRadius: TAILLE_POINT / 2,
    marginLeft: -TAILLE_POINT / 2,
  },
  pointPlein: {
    backgroundColor: couleurs.primaire,
    borderWidth: 3,
    borderColor: couleurs.blanc,
  },
  pointActuel: {
    borderColor: couleurs.primaire,
    backgroundColor: couleurs.blanc,
  },
  pointVide: {
    marginLeft: 0,
    marginRight: -TAILLE_POINT / 2,
    backgroundColor: couleurs.barreFond,
  },
  legendes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  legendeCentre: {
    alignItems: 'center',
  },
  legendeDroite: {
    alignItems: 'flex-end',
  },
  legende: {
    fontSize: 12,
    fontWeight: '600',
    color: couleurs.texte,
  },
  date: {
    fontSize: 11,
    color: couleurs.texteSecondaire,
    marginTop: 1,
  },
});
