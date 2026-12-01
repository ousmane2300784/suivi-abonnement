# suivi-abonnement

> Application pédagogique — aucune opération réelle

## Description

C'est une application mobile qui permet de suivre ses abonnements du mois,
comme Netflix, Spotify ou le forfait téléphone. On ajoute un abonnement
avec son nom, son prix et sa catégorie, et on voit la liste de tous ceux
qu'on a en cours. Le but est de savoir combien on dépense chaque mois.

C'est un projet du cours de programmation React Native
(Licence 4 Génie logiciel, UNC, exercice 17).

## Technologies

- React Native avec Expo (SDK 58)
- JavaScript

## Membres du groupe

- Hadja Ousmane Diallo (ousmane2300784)
- Ibrahima Thiam 

## Lancer l'application

1. Installer Node.js, et l'application Expo Go sur le téléphone.
2. Cloner le dépôt, puis dans le dossier du projet :

       npm install
       npx expo start

3. Scanner le QR code avec Expo Go. Le téléphone et l'ordinateur doivent
   être sur le même réseau. Si ça ne se connecte pas, utiliser :

       npx expo start --tunnel

## Cadre de simulation

- Les abonnements sont saisis à la main, il n'y a aucune connexion à un
  vrai compte (Netflix, banque, opérateur...).
- Les montants sont des valeurs d'exercice, pas les vrais tarifs des services.
- Les logos des services ne sont pas utilisés : une icône par catégorie.
