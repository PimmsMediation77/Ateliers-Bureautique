# README - Version distribuable (app)

Ce fichier documente la version distribuable contenue dans `apps/word/app/`.
Le fichier `../README.txt` documente la source de travail et les commandes de développement.

Cette version enregistre la progression dans un fichier utilisateur (pas en localStorage pour la progression).

Sources et adaptations des exercices :
- ressources initiales publiées sur Clic-formation : https://www.clic-formation.net/
- consignes, fichiers et aperçus modifiés, restructurés ou complétés pour cette application

Structure à copier sur le poste cible :
- C:\Exercices\AtelierWord\
  - index.html
  - styles.css
  - js\
  - data\
  - Docs\

Au premier lancement :
1. Une modale demande de choisir le dossier parent (souvent Documents).
2. L'utilisateur choisit un dossier existant (initiales) ou saisit de nouvelles initiales.
3. L'application crée automatiquement : Documents\<Initiales>\ProgressionAtelier\
4. Le fichier de progression est enregistré automatiquement ici :
   Documents\<Initiales>\ProgressionAtelier\progression-word.json

Notes :
- Le navigateur peut redemander l'autorisation d'accès au dossier selon ses règles de sécurité.
- Pour changer d'utilisateur, utiliser le bouton "Changer d'utilisateur" dans l'onglet Progression.
