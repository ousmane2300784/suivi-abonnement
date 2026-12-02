import { useCallback, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { calculerTotauxParCategorie } from './src/categories';
import { formaterDateDuJour, trierParPrelevement } from './src/dates';
import { equivalentMensuel } from './src/periodicites';
import { couleurs } from './src/theme';
import { useAbonnements } from './src/useAbonnements';
import BarreRecherche from './src/components/BarreRecherche';
import CarteCategories from './src/components/CarteCategories';
import CarteProchain from './src/components/CarteProchain';
import CarteTotal from './src/components/CarteTotal';
import FormulaireAbonnement from './src/components/FormulaireAbonnement';
import LigneAbonnement from './src/components/LigneAbonnement';

// Écran d'accueil : salutation, carte noire du total, prochain prélèvement,
// recherche, puis la liste. Le formulaire s'ouvre dans une fiche par-dessus.
export default function App() {
  const { abonnements, charge, erreurStockage, ajouter, modifier, supprimer } =
    useAbonnements();
  // Fiche ouverte : null = fermée, 'nouveau' = ajout, sinon l'id de l'abonnement modifié.
  const [fiche, setFiche] = useState(null);
  const [repartitionOuverte, setRepartitionOuverte] = useState(false);
  const [recherche, setRecherche] = useState('');
  const [filtre, setFiltre] = useState(null); // id de catégorie, ou null = toutes

  // Coût par mois : un abonnement annuel compte pour 1/12 de son prix, etc.
  const total = abonnements.reduce((somme, a) => somme + equivalentMensuel(a), 0);
  const totauxParCategorie = calculerTotauxParCategorie(abonnements);
  // Liste triée : le prochain prélèvement en premier.
  const listeTriee = trierParPrelevement(abonnements);
  const prochain = listeTriee.find((a) => a.jour);
  const abonnementOuvert = abonnements.find((a) => a.id === fiche);

  // Recherche (sans tenir compte des majuscules) + filtre par catégorie.
  const texte = recherche.trim().toLowerCase();
  const filtreActif = totauxParCategorie.some((c) => c.id === filtre) ? filtre : null;
  const listeAffichee = listeTriee.filter(
    (a) =>
      (filtreActif === null || a.categorie === filtreActif) &&
      (texte === '' || a.nom.toLowerCase().includes(texte))
  );

  const fermerFiche = () => setFiche(null);

  function valider(donnees) {
    if (abonnementOuvert) modifier(abonnementOuvert.id, donnees);
    else ajouter(donnees);
    fermerFiche();
  }

  function confirmerSuppression() {
    const abonnement = abonnementOuvert;
    if (!abonnement) return;
    Alert.alert('Supprimer ?', `Supprimer « ${abonnement.nom} » ? Ce n’est pas réversible.`, [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: () => {
          supprimer(abonnement.id);
          fermerFiche();
        },
      },
    ]);
  }

  // useCallback : même fonction à chaque rendu, pour que memo évite de redessiner les lignes.
  const ouvrir = useCallback((abonnement) => setFiche(abonnement.id), []);
  const afficherLigne = useCallback(
    ({ item }) => <LigneAbonnement abonnement={item} onOuvrir={ouvrir} />,
    [ouvrir]
  );

  let messageVide;
  if (!charge) messageVide = { titre: 'Chargement…', texte: '' };
  else if (abonnements.length === 0)
    messageVide = {
      titre: 'Aucun abonnement',
      texte: 'Touche « ＋ Ajouter » sur la carte noire pour ajouter le premier.',
    };
  else messageVide = { titre: 'Aucun résultat', texte: 'Essaie un autre nom ou une autre catégorie.' };

  return (
    <View style={styles.ecran}>
      <StatusBar style="dark" />

      <FlatList
        data={listeAffichee}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.contenu}
        keyboardShouldPersistTaps="handled"
        renderItem={afficherLigne}
        // Optimisation demandée par l'énoncé :
        initialNumToRender={10} // lignes dessinées au premier affichage
        maxToRenderPerBatch={10} // lignes ajoutées par lot pendant le défilement
        windowSize={5} // zone gardée en mémoire : 5 écrans de haut
        ListHeaderComponent={
          <View>
            <View style={styles.entete}>
              <Text style={styles.bonjour} accessibilityRole="header">
                Bonjour
              </Text>
              <Text style={styles.date}>{formaterDateDuJour()}</Text>
              <Text style={styles.avertissement}>
                Application pédagogique — aucune opération réelle
              </Text>
            </View>

            {erreurStockage !== '' && (
              <Text style={styles.erreur} accessibilityRole="alert">
                {erreurStockage}
              </Text>
            )}

            <CarteTotal
              total={total}
              nombre={abonnements.length}
              onAjouter={() => setFiche('nouveau')}
              repartitionOuverte={repartitionOuverte}
              onRepartition={() => setRepartitionOuverte((o) => !o)}
            />
            <CarteCategories
              totaux={totauxParCategorie}
              total={total}
              ouverte={repartitionOuverte}
            />

            <CarteProchain abonnement={prochain} onOuvrir={ouvrir} />

            {abonnements.length > 0 && (
              <>
                <BarreRecherche
                  recherche={recherche}
                  onRecherche={setRecherche}
                  filtre={filtreActif}
                  onFiltre={setFiltre}
                  categoriesPresentes={totauxParCategorie.map((c) => c.id)}
                />
                <Text style={styles.sousTitre} accessibilityRole="header">
                  Tous mes abonnements ({listeAffichee.length})
                </Text>
              </>
            )}
          </View>
        }
        ListEmptyComponent={
          <View style={styles.vide}>
            <Text style={styles.videTitre}>{messageVide.titre}</Text>
            {messageVide.texte !== '' && <Text style={styles.videTexte}>{messageVide.texte}</Text>}
          </View>
        }
      />

      <Modal
        visible={fiche !== null}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={fermerFiche} // bouton Retour d'Android
      >
        <KeyboardAvoidingView
          style={styles.ecranFiche}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          {fiche !== null && (
            <FormulaireAbonnement
              key={fiche}
              abonnement={abonnementOuvert}
              onValider={valider}
              onSupprimer={confirmerSuppression}
              onFermer={fermerFiche}
            />
          )}
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  ecran: {
    flex: 1,
    backgroundColor: couleurs.fond,
  },
  contenu: {
    paddingHorizontal: 16,
    paddingTop: 56,
    paddingBottom: 40,
  },
  entete: {
    marginBottom: 18,
  },
  bonjour: {
    fontSize: 30,
    fontWeight: '800',
    color: couleurs.texte,
    letterSpacing: -0.5,
  },
  date: {
    fontSize: 15,
    color: couleurs.texteSecondaire,
    marginTop: 2,
  },
  avertissement: {
    marginTop: 6,
    fontSize: 13,
    color: couleurs.texteSecondaire,
  },
  erreur: {
    color: couleurs.danger,
    fontSize: 15,
    marginBottom: 12,
  },
  sousTitre: {
    fontSize: 18,
    fontWeight: '700',
    color: couleurs.texte,
    marginTop: 20,
    marginBottom: 10,
  },
  vide: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 24,
  },
  videTitre: {
    fontSize: 18,
    fontWeight: '700',
    color: couleurs.texte,
    marginBottom: 6,
  },
  videTexte: {
    fontSize: 15,
    color: couleurs.texteSecondaire,
    textAlign: 'center',
  },
  ecranFiche: {
    flex: 1,
    backgroundColor: couleurs.fond,
  },
});
