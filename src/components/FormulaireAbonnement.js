import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { CATEGORIES } from '../categories';
import { lirePrix } from '../format';
import { MOYENS_PAIEMENT } from '../paiements';
import { PERIODICITES, trouverPeriodicite } from '../periodicites';
import { couleurs } from '../theme';
import BoutonPrincipal from './BoutonPrincipal';
import IconeCategorie from './IconeCategorie';

// Contenu de la fiche d'ajout ou de modification (affichée dans une fenêtre).
// Principes d'accessibilité :
//  - une étiquette visible au-dessus de chaque champ (pas seulement un exemple gris) ;
//  - l'erreur s'affiche sous le champ concerné et est annoncée ;
//  - l'essentiel d'abord, le facultatif replié dans « Plus de détails » ;
//  - des zones à toucher d'au moins 48 points.
export default function FormulaireAbonnement({ abonnement, onValider, onSupprimer, onFermer }) {
  const enEdition = Boolean(abonnement);
  const [nom, setNom] = useState(abonnement?.nom ?? '');
  const [prix, setPrix] = useState(abonnement ? String(abonnement.prix) : '');
  const [periodicite, setPeriodicite] = useState(trouverPeriodicite(abonnement?.periodicite).id);
  const [categorie, setCategorie] = useState(abonnement?.categorie ?? CATEGORIES[0].id);
  const [jour, setJour] = useState(abonnement?.jour ? String(abonnement.jour) : '');
  const [paiement, setPaiement] = useState(abonnement?.paiement ?? null);
  const [erreurs, setErreurs] = useState({});
  // Ouvert d'emblée si l'abonnement a déjà des détails facultatifs.
  const [detailsOuverts, setDetailsOuverts] = useState(
    Boolean(abonnement?.jour || abonnement?.paiement)
  );

  const mensuel = periodicite === 'mensuel';
  const periode = trouverPeriodicite(periodicite);

  function valider() {
    const nomPropre = nom.trim();
    const valeur = lirePrix(prix);
    const jourTexte = jour.trim();
    const jourNombre = !mensuel || jourTexte === '' ? null : Number(jourTexte);

    const nouvelles = {};
    if (nomPropre === '') nouvelles.nom = 'Écris le nom, par exemple Netflix.';
    if (!Number.isFinite(valeur) || valeur <= 0)
      nouvelles.prix = 'Écris un prix en chiffres, par exemple 60000.';
    if (jourNombre !== null && !(Number.isInteger(jourNombre) && jourNombre >= 1 && jourNombre <= 31)) {
      nouvelles.jour = 'Le jour doit être entre 1 et 31.';
      setDetailsOuverts(true);
    }
    setErreurs(nouvelles);
    if (Object.keys(nouvelles).length > 0) return;

    onValider({ nom: nomPropre, prix: valeur, periodicite, categorie, jour: jourNombre, paiement });
  }

  return (
    <View style={styles.feuille}>
      <View style={styles.entete}>
        <Text style={styles.titre} accessibilityRole="header">
          {enEdition ? 'Modifier' : 'Nouvel abonnement'}
        </Text>
        <Pressable
          onPress={onFermer}
          style={styles.boutonFermer}
          accessibilityRole="button"
          accessibilityLabel="Fermer sans enregistrer"
        >
          <Text style={styles.boutonFermerTexte}>Fermer</Text>
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.corps}
        keyboardShouldPersistTaps="handled"
      >
        {/* 1. Nom */}
        <Text style={styles.etiquette} nativeID="etiquette-nom">
          Nom <Text style={styles.obligatoire}>*</Text>
        </Text>
        <TextInput
          style={[styles.champ, erreurs.nom && styles.champErreur]}
          placeholder="Netflix, Spotify, forfait Orange…"
          placeholderTextColor={couleurs.texteSecondaire}
          value={nom}
          onChangeText={setNom}
          accessibilityLabelledBy="etiquette-nom"
          accessibilityLabel="Nom de l'abonnement, obligatoire"
          returnKeyType="next"
        />
        {erreurs.nom && <Erreur texte={erreurs.nom} />}

        {/* 2. Prix + périodicité */}
        <Text style={styles.etiquette}>
          Prix en GNF <Text style={styles.obligatoire}>*</Text>
        </Text>
        <TextInput
          style={[styles.champ, erreurs.prix && styles.champErreur]}
          placeholder="60000"
          placeholderTextColor={couleurs.texteSecondaire}
          value={prix}
          onChangeText={setPrix}
          keyboardType="numeric"
          accessibilityLabel={`Prix ${periode.suffixe} en francs guinéens, obligatoire`}
        />
        {erreurs.prix && <Erreur texte={erreurs.prix} />}

        <Text style={styles.etiquette}>Payé tous les…</Text>
        <View style={styles.segment} accessibilityRole="radiogroup">
          {PERIODICITES.map((p) => {
            const actif = periodicite === p.id;
            return (
              <Pressable
                key={p.id}
                onPress={() => setPeriodicite(p.id)}
                style={[styles.segmentOption, actif && styles.segmentActif]}
                accessibilityRole="radio"
                accessibilityState={{ checked: actif }}
                accessibilityLabel={`Payé chaque ${p.label.toLowerCase()}`}
              >
                <Text style={[styles.segmentTexte, actif && styles.segmentTexteActif]}>
                  {p.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* 3. Catégorie */}
        <Text style={styles.etiquette}>Catégorie</Text>
        <View style={styles.grille} accessibilityRole="radiogroup">
          {CATEGORIES.map((c) => {
            const actif = categorie === c.id;
            return (
              <Pressable
                key={c.id}
                onPress={() => setCategorie(c.id)}
                style={[styles.tuile, actif && styles.tuileActive]}
                accessibilityRole="radio"
                accessibilityState={{ checked: actif }}
                accessibilityLabel={`Catégorie ${c.label}`}
              >
                <IconeCategorie categorie={c} taille={32} />
                <Text style={[styles.tuileTexte, actif && styles.tuileTexteActif]} numberOfLines={1}>
                  {c.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* 4. Facultatif, replié */}
        <Pressable
          onPress={() => setDetailsOuverts((o) => !o)}
          style={styles.depliant}
          accessibilityRole="button"
          accessibilityState={{ expanded: detailsOuverts }}
          accessibilityLabel="Plus de détails, facultatif"
        >
          <Text style={styles.depliantTexte}>
            {detailsOuverts ? '▾' : '▸'} Plus de détails (facultatif)
          </Text>
        </Pressable>

        {detailsOuverts && (
          <View>
            {mensuel && (
              <>
                <Text style={styles.etiquette}>Jour du prélèvement (1 à 31)</Text>
                <TextInput
                  style={[styles.champ, styles.champCourt, erreurs.jour && styles.champErreur]}
                  placeholder="5"
                  placeholderTextColor={couleurs.texteSecondaire}
                  value={jour}
                  onChangeText={setJour}
                  keyboardType="number-pad"
                  maxLength={2}
                  accessibilityLabel="Jour du prélèvement dans le mois, de 1 à 31"
                />
                {erreurs.jour && <Erreur texte={erreurs.jour} />}
              </>
            )}

            <Text style={styles.etiquette}>Moyen de paiement</Text>
            <View style={styles.puces} accessibilityRole="radiogroup">
              {MOYENS_PAIEMENT.map((m) => {
                const actif = paiement === m.id;
                return (
                  <Pressable
                    key={m.id}
                    // Toucher à nouveau le moyen choisi le désélectionne.
                    onPress={() => setPaiement(actif ? null : m.id)}
                    style={[styles.puce, actif && { backgroundColor: m.couleur, borderColor: m.couleur }]}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: actif }}
                    accessibilityLabel={`Payé avec ${m.label}`}
                  >
                    <Text style={[styles.puceTexte, actif && styles.puceTexteActif]}>{m.label}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        )}

        <BoutonPrincipal
          style={styles.boutonPrincipal}
          libelle={enEdition ? 'Enregistrer' : 'Ajouter l’abonnement'}
          onPress={valider}
        />

        {enEdition && (
          <Pressable
            style={styles.boutonSupprimer}
            onPress={onSupprimer}
            accessibilityRole="button"
            accessibilityLabel={`Supprimer ${abonnement.nom}`}
          >
            <Text style={styles.boutonSupprimerTexte}>Supprimer cet abonnement</Text>
          </Pressable>
        )}
      </ScrollView>
    </View>
  );
}

function Erreur({ texte }) {
  return (
    <Text style={styles.erreur} accessibilityLiveRegion="polite" accessibilityRole="alert">
      {texte}
    </Text>
  );
}

const TOUCHE_MIN = 48;

const styles = StyleSheet.create({
  feuille: {
    flex: 1,
    backgroundColor: couleurs.fond,
  },
  entete: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 8,
  },
  titre: {
    fontSize: 24,
    fontWeight: '700',
    color: couleurs.texte,
  },
  boutonFermer: {
    minHeight: TOUCHE_MIN,
    minWidth: TOUCHE_MIN,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  boutonFermerTexte: {
    fontSize: 16,
    color: couleurs.primaire,
    fontWeight: '600',
  },
  corps: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  etiquette: {
    fontSize: 15,
    fontWeight: '600',
    color: couleurs.texte,
    marginTop: 16,
    marginBottom: 8,
  },
  obligatoire: {
    color: couleurs.danger,
  },
  champ: {
    minHeight: 52,
    borderWidth: 1.5,
    borderColor: couleurs.bordure,
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 17,
    color: couleurs.texte,
    backgroundColor: couleurs.carte,
  },
  champCourt: {
    width: 100,
  },
  champErreur: {
    borderColor: couleurs.danger,
  },
  erreur: {
    color: couleurs.danger,
    fontSize: 14,
    marginTop: 6,
  },
  segment: {
    flexDirection: 'row',
    backgroundColor: couleurs.barreFond,
    borderRadius: 12,
    padding: 4,
  },
  segmentOption: {
    flex: 1,
    minHeight: 44,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
  },
  segmentActif: {
    backgroundColor: couleurs.primaire,
  },
  segmentTexte: {
    fontSize: 15,
    color: couleurs.texte,
    fontWeight: '600',
  },
  segmentTexteActif: {
    color: couleurs.blanc,
  },
  grille: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  tuile: {
    width: '31%',
    minHeight: 76,
    borderWidth: 1.5,
    borderColor: couleurs.bordure,
    borderRadius: 12,
    backgroundColor: couleurs.carte,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    marginBottom: 8,
  },
  tuileActive: {
    borderColor: couleurs.primaire,
    borderWidth: 2.5,
    backgroundColor: couleurs.carteHaute,
  },
  tuileTexte: {
    fontSize: 13,
    color: couleurs.texte,
    marginTop: 6,
  },
  tuileTexteActif: {
    color: couleurs.primaire,
    fontWeight: '700',
  },
  depliant: {
    minHeight: TOUCHE_MIN,
    justifyContent: 'center',
    marginTop: 8,
  },
  depliantTexte: {
    fontSize: 16,
    color: couleurs.primaire,
    fontWeight: '600',
  },
  puces: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  puce: {
    minHeight: 44,
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: couleurs.bordure,
    borderRadius: 22,
    paddingHorizontal: 14,
    marginRight: 8,
    marginBottom: 8,
    backgroundColor: couleurs.carte,
  },
  puceTexte: {
    fontSize: 15,
    color: couleurs.texte,
  },
  puceTexteActif: {
    color: couleurs.blanc,
    fontWeight: '600',
  },
  boutonPrincipal: {
    marginTop: 28,
  },
  boutonSupprimer: {
    minHeight: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    backgroundColor: couleurs.dangerFond,
  },
  boutonSupprimerTexte: {
    color: couleurs.danger,
    fontSize: 16,
    fontWeight: '600',
  },
});
