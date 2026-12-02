import { useCallback, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Clé sous laquelle la liste est enregistrée sur le téléphone.
const CLE_STOCKAGE = 'suivi-abonnement:abonnements';

// Liste des abonnements, enregistrée sur le téléphone (AsyncStorage).
export function useAbonnements() {
  const [abonnements, setAbonnements] = useState([]);
  const [charge, setCharge] = useState(false);
  const [erreurStockage, setErreurStockage] = useState('');

  // Au démarrage : relire la liste enregistrée.
  useEffect(() => {
    AsyncStorage.getItem(CLE_STOCKAGE)
      .then((texte) => {
        if (texte) {
          const liste = JSON.parse(texte);
          if (Array.isArray(liste)) setAbonnements(liste);
        }
      })
      .catch(() =>
        setErreurStockage('Impossible de relire les abonnements enregistrés.')
      )
      .finally(() => setCharge(true));
  }, []);

  // À chaque changement (après le chargement) : enregistrer la liste.
  useEffect(() => {
    if (!charge) return;
    AsyncStorage.setItem(CLE_STOCKAGE, JSON.stringify(abonnements)).catch(() =>
      setErreurStockage('Impossible d’enregistrer les abonnements.')
    );
  }, [abonnements, charge]);

  // donnees = { nom, prix, periodicite, categorie, jour } ; jour peut être null.
  // useCallback : fonctions stables, pour ne pas redessiner toute la liste à chaque rendu.
  const ajouter = useCallback((donnees) => {
    setAbonnements((liste) => [...liste, { id: String(Date.now()), ...donnees }]);
  }, []);

  const modifier = useCallback((id, donnees) => {
    setAbonnements((liste) =>
      liste.map((a) => (a.id === id ? { ...a, ...donnees } : a))
    );
  }, []);

  const supprimer = useCallback((id) => {
    setAbonnements((liste) => liste.filter((a) => a.id !== id));
  }, []);

  return { abonnements, charge, erreurStockage, ajouter, modifier, supprimer };
}
