# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [1.55.0](///compare/v0.1.27...v1.55.0) (2026-11-30)


### Features

* **assets:** servir les telechargements depuis GitHub Pages 211612e
* **atelier-core:** accueil graphique et page « Où j'en suis » a10fe97
* **core:** accueil dédié quand personne n'est identifié cf2f6e4
* **core:** active la reprise du dernier exercice depuis n'importe quel poste b23b245
* **core:** ajoute un bandeau de secours vers Clic-formation aed865d
* **core:** refondre l'accueil module avec une carte unique et un fil « vous êtes ici » 77b0cb6
* **core:** reprend le dernier exercice depuis n'importe quel poste 1a4ed76
* **core:** simplifier le changement d'utilisateur avec un choix par carte 8f0fe71
* **core:** vérifier l'identité chaque jour et simplifier la navigation 8be8b69
* **pages:** ajouter l'apercu local du site sous /Ateliers-Bureautique 4973495
* **releases:** vue utilisateur compacte et alias do rel cdda5ee
* **ui:** ajouter les fiches d'aide « Détails » sur les étapes d'exercice b80b46b
* **user-setup:** bouton X au survol pour retirer un utilisateur de la liste 8352865
* **viewer:** etape en cours cliquable et fiche de la visionneuse 655fcc1
* **viewer:** panneau d'images et fenetre flottante pour l'ecran partage 7900ed0


### Bug Fixes

* **assets:** disambiguate controles formulaire download names 8f0b9c6
* **assets:** remap Google Drive download links 59a1209
* **ci:** chemin Git Bash construit en style Windows sur tout hote 6221b80
* **core:** afficher l'accueil du module au changement de module bbd48ac
* **core:** agrandir le texte du bouton Continuer de l'accueil 2e01a69
* **core:** aide en 3 étapes pour choisir le dossier d'un nouvel utilisateur 44913c3
* **core:** conseil « Autoriser à chaque visite » sur l'écran Qui êtes-vous 56db246
* **core:** message dédié quand l'atelier est ouvert depuis un fichier a5c7fcd
* **core:** ne plus rester bloqué quand le navigateur n'affiche pas la demande d'accès 1ddf57a
* **core:** ouvrir le choix du dossier quand l'accès enregistré échoue 91dc8c1
* **core:** ouvrir les liens internes même quand l'accès au dossier est à réautoriser 0e6d289
* **core:** sync:app garde le suffixe ?v= des scripts partages 2357211
* **excel:** aligner le libellé de niveau sur le niveau de chaque exercice 360483f
* **excel:** clarifier l'exercice formulaire de saisie et retirer l'annexe inadaptée 7420314
* **excel:** clarifier les étapes et critères des exercices de mise en forme 3 à 6 ad874bf
* **excel:** corriger description de l'exercice excel-ex-001 50fe77f
* **excel:** corriger description de l'exercice excel-ex-002 3c828d9
* **excel:** corriger description de l'exercice excel-ex-003 92c242f
* **excel:** corriger description de l'exercice excel-ex-004 2e6f7c8
* **excel:** corriger description de l'exercice excel-ex-005 872f553
* **excel:** corriger description de l'exercice excel-ex-018 b5bb6b5
* **excel:** corriger description de l'exercice excel-ex-020 40b1c16
* **excel:** corriger description de l'exercice excel-ex-021 93b482b
* **excel:** corriger description de l'exercice excel-ex-022 ed75433
* **excel:** corriger description de l'exercice excel-ex-024 72b57e0
* **excel:** corriger description de l'exercice excel-ex-025 4738586
* **excel:** corriger description de l'exercice excel-ex-026 e8ad145
* **excel:** corriger description de l'exercice excel-ex-027 7f3e9b9
* **excel:** corriger description de l'exercice excel-ex-028 7ec2909
* **excel:** corriger description de l'exercice excel-ex-036 98e5ece
* **excel:** corriger description de l'exercice excel-ex-037 b8ca700
* **excel:** corriger description de l'exercice excel-ex-038 0a80c43
* **excel:** corriger description de l'exercice excel-ex-089 0ed205d
* **excel:** corriger description de l'exercice excel-ex-090 503fc49
* **excel:** corriger description de l'exercice excel-ex-091 88721a2
* **excel:** corriger description de l'exercice excel-ex-092 3838dea
* **excel:** corriger description de l'exercice excel-ex-093 fbeb0a9
* **excel:** corriger description de l'exercice excel-ex-094 99f43bf
* **excel:** corriger description de l'exercice excel-ex-102 623d026
* **excel:** corriger description de l'exercice excel-ex-117 97a4b5c
* **excel:** corriger description de l'exercice excel-ex-118 c33c81c
* **excel:** corriger description de l'exercice excel-ex-119 d1f1614
* **excel:** corriger description de l'exercice excel-ex-135 e9b49ac
* **excel:** corriger description de l'exercice excel-ex-136 7f84f4a
* **excel:** corriger description de l'exercice excel-ex-137 13eefb6
* **excel:** corriger description de l'exercice excel-ex-138 c7fffd8
* **excel:** corriger description de l'exercice excel-ex-139 e8766c5
* **excel:** corriger description de l'exercice excel-ex-140 b8c7eb0
* **excel:** corriger description de l'exercice excel-ex-142 4976888
* **excel:** corriger description de l'exercice excel-ex-143 f396f11
* **excel:** corriger description de l'exercice excel-ex-144 f56cf14
* **excel:** corriger description de l'exercice excel-ex-145 4153636
* **excel:** corriger description de l'exercice excel-ex-147 056a766
* **excel:** corriger description de l'exercice excel-ex-148 904d829
* **excel:** corriger description de l'exercice excel-ex-149 ca3cde7
* **excel:** corriger description de l'exercice excel-ex-150 1fd200e
* **excel:** corriger description de l'exercice excel-ex-151 032061d
* **excel:** corriger description de l'exercice excel-ex-152 9a82ba3
* **excel:** corriger description de l'exercice excel-ex-155 488ec3e
* **excel:** corriger description de l'exercice excel-ex-172 ed39434
* **excel:** corriger description de l'exercice excel-ex-173 1c03ac8
* **excel:** corriger description de l'exercice excel-ex-174 e2a000b
* **excel:** corriger description de l'exercice excel-ex-183 13db86b
* **excel:** corriger description de l'exercice excel-ex-188 cd4bfd8
* **excel:** corriger description de l'exercice excel-ex-189 0fd4967
* **excel:** corriger description de l'exercice excel-ex-190 b49f7cc
* **excel:** corriger description de l'exercice excel-ex-195 b6dc2fe
* **excel:** corriger description de l'exercice excel-ex-209 e0f87cd
* **excel:** corriger description de l'exercice excel-ex-221 7f5ecff
* **excel:** corriger description de l'exercice excel-ex-222 d1039a6
* **excel:** corriger description de l'exercice excel-ex-223 b4a1925
* **excel:** corriger description de l'exercice excel-ex-224 dcf3bd9
* **excel:** corriger description de l'exercice excel-ex-225 99776ee
* **excel:** corriger description de l'exercice excel-ex-227 70efac3
* **excel:** corriger description de l'exercice excel-ex-228 780062b
* **excel:** corriger description de l'exercice excel-ex-229 5a46ead
* **excel:** corriger description de l'exercice excel-ex-230 c341cbe
* **excel:** corriger description de l'exercice excel-ex-231 342b185
* **excel:** corriger description de l'exercice excel-ex-232 96e57e9
* **excel:** corriger description de l'exercice excel-ex-233 f5ebdd9
* **excel:** corriger description de l'exercice excel-ex-234 99cda5f
* **excel:** corriger description de l'exercice excel-ex-235 7a75603
* **excel:** corriger description de l'exercice excel-ex-236 f4bc0cd
* **excel:** corriger description et images énoncé et résultat de l'exercice excel-ex-122 2d3b2e2
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-046 f0869be
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-073 80d2a8a
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-079 5956c71
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-121 06ce129
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-158 3188045
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-159 1f6d39f
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-180 fe462c8
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-181 6a58561
* **excel:** corriger les fichiers et étapes des exercices insertion de cellules et sélection non contiguë 62b09bd
* **excel:** corriger titre et description de l'exercice excel-ex-023 aad370f
* **excel:** corriger titre et description de l'exercice excel-ex-055 75efc96
* **excel:** corriger titre et description de l'exercice excel-ex-056 cf880b1
* **excel:** corriger titre et description de l'exercice excel-ex-095 48118ae
* **excel:** corriger titre et description de l'exercice excel-ex-098 1adf9aa
* **excel:** corriger titre et description de l'exercice excel-ex-100 0c5b1b5
* **excel:** corriger titre et description de l'exercice excel-ex-101 e659369
* **excel:** corriger titre et description de l'exercice excel-ex-103 bd52409
* **excel:** corriger titre et description de l'exercice excel-ex-104 4f67e76
* **excel:** corriger titre et description de l'exercice excel-ex-105 7dc9854
* **excel:** corriger titre et description de l'exercice excel-ex-106 953530a
* **excel:** corriger titre et description de l'exercice excel-ex-107 6dd90be
* **excel:** corriger titre et description de l'exercice excel-ex-108 a2540d6
* **excel:** corriger titre et description de l'exercice excel-ex-109 a87813a
* **excel:** corriger titre et description de l'exercice excel-ex-110 8bcd7db
* **excel:** corriger titre et description de l'exercice excel-ex-111 62351c6
* **excel:** corriger titre et description de l'exercice excel-ex-112 732930a
* **excel:** corriger titre et description de l'exercice excel-ex-113 ae25461
* **excel:** corriger titre et description de l'exercice excel-ex-114 a22ab7c
* **excel:** corriger titre et description de l'exercice excel-ex-115 f5d0406
* **excel:** corriger titre et description de l'exercice excel-ex-116 44c23b0
* **excel:** corriger titre et description de l'exercice excel-ex-120 1655b1b
* **excel:** corriger titre et description de l'exercice excel-ex-124 93596e1
* **excel:** corriger titre et description de l'exercice excel-ex-125 4f122fc
* **excel:** corriger titre et description de l'exercice excel-ex-141 eaecc66
* **excel:** corriger titre et description de l'exercice excel-ex-146 364f0f5
* **excel:** corriger titre et description de l'exercice excel-ex-156 c474c74
* **excel:** corriger titre et description de l'exercice excel-ex-161 c92a35b
* **excel:** corriger titre et description de l'exercice excel-ex-162 99f2e7c
* **excel:** corriger titre et description de l'exercice excel-ex-171 2dd3c79
* **excel:** corriger titre et description de l'exercice excel-ex-175 a98be06
* **excel:** corriger titre et description de l'exercice excel-ex-184 37608d8
* **excel:** corriger titre et description de l'exercice excel-ex-185 2d45b45
* **excel:** corriger titre et description de l'exercice excel-ex-186 0bd670d
* **excel:** corriger titre et description de l'exercice excel-ex-187 7c608a8
* **excel:** corriger titre et description de l'exercice excel-ex-200 302ef39
* **excel:** corriger titre et description de l'exercice excel-ex-201 6caa5ba
* **excel:** corriger titre et description de l'exercice excel-ex-202 c2f4db8
* **excel:** corriger titre et description de l'exercice excel-ex-203 98c7c92
* **excel:** corriger titre et description de l'exercice excel-ex-204 333eb7a
* **excel:** corriger titre et description de l'exercice excel-ex-205 ca7a21b
* **excel:** corriger titre et description de l'exercice excel-ex-206 91c3dfd
* **excel:** corriger titre et description de l'exercice excel-ex-207 b71d809
* **excel:** corriger titre et description de l'exercice excel-ex-208 bfddf70
* **excel:** corriger titre et description de l'exercice excel-ex-210 66d904e
* **excel:** corriger titre et description de l'exercice excel-ex-211 2f52ed7
* **excel:** corriger titre et description de l'exercice excel-ex-214 5f401c4
* **excel:** corriger titre et description de l'exercice excel-ex-216 56df216
* **excel:** corriger titre et description de l'exercice excel-ex-217 3413c11
* **excel:** corriger titre et description de l'exercice excel-ex-220 12c8efb
* **excel:** corriger titre et description de l'exercice excel-ex-226 d757ef8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-096 b62e769
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-099 56cc1e0
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-157 8a59230
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-160 bcd33f2
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-176 54f8715
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-177 f3617f6
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-178 3fcf9e9
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-179 b1899dd
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-182 72472bb
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-212 cdf8b03
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-213 44c8bf8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-215 4c6a567
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-218 89f9ba4
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-219 ff2d044
* **excel:** réécrire d'après la source les instructions génériques de 35 exercices et corriger 4 fichiers liés 2dc97ee
* **excel:** relier chaque série de saisie à son image avec des onglets ad05de9
* **excel:** relier l'étape bouton formulaire à sa fiche d'aide 477ef5d
* **excel:** reorganiser les etapes de l'exercice excel-ex-161 b3d1d7a
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie du tableau simple f8e4a04
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie et mise en couleur 2fb66e4
* **excel:** retirer les fichiers inadaptés et détailler les étapes des exercices de mise en forme 172b1db
* **excel:** retirer les fichiers inadaptés et réécrire les étapes des exercices de sélection 0871cd6
* **exercices:** masque « Activer la modification » sans fichier Office b8369ae
* **exercises:** apply coherence revision for Excel and PowerPoint ece0a7b
* **exercises:** interpret enonces without forcing downloads 175b928
* **exercises:** restore missing download assets for ex-043 ex-098 ex-115 and excel-ex-169 840f366
* **exercises:** restore missing expected visuals and add integrity tests d910948
* **feedback:** accents, cas du fichier existant et options côte à côte avec icônes 88d24f1
* **feedback:** consignes d'enregistrement pas à pas pour débutants e374797
* **powerpoint:** aligner assets et consignes sur les sources clic-formation 53003aa
* **powerpoint:** démarrer ex-001 sur PPT vierge sans fichier de travail 74f729d
* **powerpoint:** icone parasite retiree du point de depart de l'exercice 5 84536e6
* **release:** regenerer app/ apres le bump de version 5cecc91
* **ui:** afficher les titres d'étape sur une seule ligne 3c1130b
* **ui:** appliquer la typographie française autour des deux-points 6eacbe4
* **ui:** appliquer les couleurs du module Excel et PowerPoint sur la page exercice a7ec98f
* **ui:** styles des etapes du rappel de sauvegarde dans Excel et PowerPoint d856b23
* **ui:** une seule dominante de couleur par module sur la page exercice 4048cfe, closes #C43E1
* **viewer:** ameliorer bouton Dezoomer et retablir le pan a la main 155b4c8
* **viewer:** legende au-dessus, bouton Dezoomer et libelles de telechargement edcd708
* **word:** afficher les onglets de variantes d'exercice 1125955
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-053 7a1e55e
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-145 bf329ca
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-146 41283c9
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-150 c75b58c
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-203 4abfbc8
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-205 499fd75
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-211 16b6b42
* **word:** aligner le libellé de niveau sur le niveau de chaque exercice f91d5c1
* **word:** corriger description de l'exercice ex-212 ce8e4f8
* **word:** corriger description de l'exercice ex-213 8a2ca2e
* **word:** corriger images énoncé et résultat de l'exercice ex-040 7e282bd
* **word:** corriger images énoncé et résultat de l'exercice ex-096 6a28440
* **word:** corriger images énoncé et résultat de l'exercice ex-131 bf5dcd3
* **word:** corriger images énoncé et résultat de l'exercice ex-153 fd89808
* **word:** corriger images énoncé et résultat de l'exercice ex-154 19526fa
* **word:** corriger images énoncé et résultat de l'exercice ex-155 77993d3
* **word:** corriger images énoncé et résultat de l'exercice ex-156 055118f
* **word:** corriger images énoncé et résultat de l'exercice ex-157 d09f364
* **word:** corriger images énoncé et résultat de l'exercice ex-160 293068d
* **word:** corriger images énoncé et résultat de l'exercice ex-163 102bb68
* **word:** corriger images énoncé et résultat de l'exercice ex-165 fbc179a
* **word:** corriger images énoncé et résultat de l'exercice ex-166 7e05595
* **word:** corriger images énoncé et résultat de l'exercice ex-168 fa0d2f2
* **word:** corriger les fichiers et les étapes des exercices ex-048 et ex-065 b067d2e
* **word:** corriger titre et description de l'exercice ex-193 06ac4d6
* **word:** détaille les étapes de l'exercice Gérer les documents 1 0f48363
* **word:** reconstituer les consignes tronquées de 38 exercices et réécrire leurs critères en compétences 2c1881e
* **word:** réécrire d'après la source les instructions génériques de 27 exercices 3988995
* **word:** réécrire les étapes et critères de l'exercice mise en forme d'un courrier 3526185
* **word:** remettre dans les étapes les consignes rangées dans les critères de 47 exercices et réécrire les critères en compétences 15137df
* **word:** séparer consignes et critères de réussite de l'exercice raccourci clavier bd046a6
* **word:** séparer consignes et critères de réussite des exercices aligner du texte et paragraphes 160ef84

## [1.54.0](///compare/v0.1.27...v1.54.0) (2026-11-27)


### Features

* **assets:** servir les telechargements depuis GitHub Pages 211612e
* **atelier-core:** accueil graphique et page « Où j'en suis » a10fe97
* **core:** accueil dédié quand personne n'est identifié cf2f6e4
* **core:** ajoute un bandeau de secours vers Clic-formation aed865d
* **core:** refondre l'accueil module avec une carte unique et un fil « vous êtes ici » 77b0cb6
* **core:** reprend le dernier exercice depuis n'importe quel poste 1a4ed76
* **core:** simplifier le changement d'utilisateur avec un choix par carte 8f0fe71
* **core:** vérifier l'identité chaque jour et simplifier la navigation 8be8b69
* **pages:** ajouter l'apercu local du site sous /Ateliers-Bureautique 4973495
* **releases:** vue utilisateur compacte et alias do rel cdda5ee
* **ui:** ajouter les fiches d'aide « Détails » sur les étapes d'exercice b80b46b
* **user-setup:** bouton X au survol pour retirer un utilisateur de la liste 8352865
* **viewer:** etape en cours cliquable et fiche de la visionneuse 655fcc1
* **viewer:** panneau d'images et fenetre flottante pour l'ecran partage 7900ed0


### Bug Fixes

* **assets:** disambiguate controles formulaire download names 8f0b9c6
* **assets:** remap Google Drive download links 59a1209
* **ci:** chemin Git Bash construit en style Windows sur tout hote 6221b80
* **core:** afficher l'accueil du module au changement de module bbd48ac
* **core:** agrandir le texte du bouton Continuer de l'accueil 2e01a69
* **core:** aide en 3 étapes pour choisir le dossier d'un nouvel utilisateur 44913c3
* **core:** conseil « Autoriser à chaque visite » sur l'écran Qui êtes-vous 56db246
* **core:** message dédié quand l'atelier est ouvert depuis un fichier a5c7fcd
* **core:** ne plus rester bloqué quand le navigateur n'affiche pas la demande d'accès 1ddf57a
* **core:** ouvrir le choix du dossier quand l'accès enregistré échoue 91dc8c1
* **core:** ouvrir les liens internes même quand l'accès au dossier est à réautoriser 0e6d289
* **core:** sync:app garde le suffixe ?v= des scripts partages 2357211
* **excel:** aligner le libellé de niveau sur le niveau de chaque exercice 360483f
* **excel:** clarifier l'exercice formulaire de saisie et retirer l'annexe inadaptée 7420314
* **excel:** clarifier les étapes et critères des exercices de mise en forme 3 à 6 ad874bf
* **excel:** corriger description de l'exercice excel-ex-001 50fe77f
* **excel:** corriger description de l'exercice excel-ex-002 3c828d9
* **excel:** corriger description de l'exercice excel-ex-003 92c242f
* **excel:** corriger description de l'exercice excel-ex-004 2e6f7c8
* **excel:** corriger description de l'exercice excel-ex-005 872f553
* **excel:** corriger description de l'exercice excel-ex-018 b5bb6b5
* **excel:** corriger description de l'exercice excel-ex-020 40b1c16
* **excel:** corriger description de l'exercice excel-ex-021 93b482b
* **excel:** corriger description de l'exercice excel-ex-022 ed75433
* **excel:** corriger description de l'exercice excel-ex-024 72b57e0
* **excel:** corriger description de l'exercice excel-ex-025 4738586
* **excel:** corriger description de l'exercice excel-ex-026 e8ad145
* **excel:** corriger description de l'exercice excel-ex-027 7f3e9b9
* **excel:** corriger description de l'exercice excel-ex-028 7ec2909
* **excel:** corriger description de l'exercice excel-ex-036 98e5ece
* **excel:** corriger description de l'exercice excel-ex-037 b8ca700
* **excel:** corriger description de l'exercice excel-ex-038 0a80c43
* **excel:** corriger description de l'exercice excel-ex-089 0ed205d
* **excel:** corriger description de l'exercice excel-ex-090 503fc49
* **excel:** corriger description de l'exercice excel-ex-091 88721a2
* **excel:** corriger description de l'exercice excel-ex-092 3838dea
* **excel:** corriger description de l'exercice excel-ex-093 fbeb0a9
* **excel:** corriger description de l'exercice excel-ex-094 99f43bf
* **excel:** corriger description de l'exercice excel-ex-102 623d026
* **excel:** corriger description de l'exercice excel-ex-117 97a4b5c
* **excel:** corriger description de l'exercice excel-ex-118 c33c81c
* **excel:** corriger description de l'exercice excel-ex-119 d1f1614
* **excel:** corriger description de l'exercice excel-ex-135 e9b49ac
* **excel:** corriger description de l'exercice excel-ex-136 7f84f4a
* **excel:** corriger description de l'exercice excel-ex-137 13eefb6
* **excel:** corriger description de l'exercice excel-ex-138 c7fffd8
* **excel:** corriger description de l'exercice excel-ex-139 e8766c5
* **excel:** corriger description de l'exercice excel-ex-140 b8c7eb0
* **excel:** corriger description de l'exercice excel-ex-142 4976888
* **excel:** corriger description de l'exercice excel-ex-143 f396f11
* **excel:** corriger description de l'exercice excel-ex-144 f56cf14
* **excel:** corriger description de l'exercice excel-ex-145 4153636
* **excel:** corriger description de l'exercice excel-ex-147 056a766
* **excel:** corriger description de l'exercice excel-ex-148 904d829
* **excel:** corriger description de l'exercice excel-ex-149 ca3cde7
* **excel:** corriger description de l'exercice excel-ex-150 1fd200e
* **excel:** corriger description de l'exercice excel-ex-151 032061d
* **excel:** corriger description de l'exercice excel-ex-152 9a82ba3
* **excel:** corriger description de l'exercice excel-ex-155 488ec3e
* **excel:** corriger description de l'exercice excel-ex-172 ed39434
* **excel:** corriger description de l'exercice excel-ex-173 1c03ac8
* **excel:** corriger description de l'exercice excel-ex-174 e2a000b
* **excel:** corriger description de l'exercice excel-ex-183 13db86b
* **excel:** corriger description de l'exercice excel-ex-188 cd4bfd8
* **excel:** corriger description de l'exercice excel-ex-189 0fd4967
* **excel:** corriger description de l'exercice excel-ex-190 b49f7cc
* **excel:** corriger description de l'exercice excel-ex-195 b6dc2fe
* **excel:** corriger description de l'exercice excel-ex-209 e0f87cd
* **excel:** corriger description de l'exercice excel-ex-221 7f5ecff
* **excel:** corriger description de l'exercice excel-ex-222 d1039a6
* **excel:** corriger description de l'exercice excel-ex-223 b4a1925
* **excel:** corriger description de l'exercice excel-ex-224 dcf3bd9
* **excel:** corriger description de l'exercice excel-ex-225 99776ee
* **excel:** corriger description de l'exercice excel-ex-227 70efac3
* **excel:** corriger description de l'exercice excel-ex-228 780062b
* **excel:** corriger description de l'exercice excel-ex-229 5a46ead
* **excel:** corriger description de l'exercice excel-ex-230 c341cbe
* **excel:** corriger description de l'exercice excel-ex-231 342b185
* **excel:** corriger description de l'exercice excel-ex-232 96e57e9
* **excel:** corriger description de l'exercice excel-ex-233 f5ebdd9
* **excel:** corriger description de l'exercice excel-ex-234 99cda5f
* **excel:** corriger description de l'exercice excel-ex-235 7a75603
* **excel:** corriger description de l'exercice excel-ex-236 f4bc0cd
* **excel:** corriger description et images énoncé et résultat de l'exercice excel-ex-122 2d3b2e2
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-046 f0869be
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-073 80d2a8a
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-079 5956c71
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-121 06ce129
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-158 3188045
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-159 1f6d39f
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-180 fe462c8
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-181 6a58561
* **excel:** corriger les fichiers et étapes des exercices insertion de cellules et sélection non contiguë 62b09bd
* **excel:** corriger titre et description de l'exercice excel-ex-023 aad370f
* **excel:** corriger titre et description de l'exercice excel-ex-055 75efc96
* **excel:** corriger titre et description de l'exercice excel-ex-056 cf880b1
* **excel:** corriger titre et description de l'exercice excel-ex-095 48118ae
* **excel:** corriger titre et description de l'exercice excel-ex-098 1adf9aa
* **excel:** corriger titre et description de l'exercice excel-ex-100 0c5b1b5
* **excel:** corriger titre et description de l'exercice excel-ex-101 e659369
* **excel:** corriger titre et description de l'exercice excel-ex-103 bd52409
* **excel:** corriger titre et description de l'exercice excel-ex-104 4f67e76
* **excel:** corriger titre et description de l'exercice excel-ex-105 7dc9854
* **excel:** corriger titre et description de l'exercice excel-ex-106 953530a
* **excel:** corriger titre et description de l'exercice excel-ex-107 6dd90be
* **excel:** corriger titre et description de l'exercice excel-ex-108 a2540d6
* **excel:** corriger titre et description de l'exercice excel-ex-109 a87813a
* **excel:** corriger titre et description de l'exercice excel-ex-110 8bcd7db
* **excel:** corriger titre et description de l'exercice excel-ex-111 62351c6
* **excel:** corriger titre et description de l'exercice excel-ex-112 732930a
* **excel:** corriger titre et description de l'exercice excel-ex-113 ae25461
* **excel:** corriger titre et description de l'exercice excel-ex-114 a22ab7c
* **excel:** corriger titre et description de l'exercice excel-ex-115 f5d0406
* **excel:** corriger titre et description de l'exercice excel-ex-116 44c23b0
* **excel:** corriger titre et description de l'exercice excel-ex-120 1655b1b
* **excel:** corriger titre et description de l'exercice excel-ex-124 93596e1
* **excel:** corriger titre et description de l'exercice excel-ex-125 4f122fc
* **excel:** corriger titre et description de l'exercice excel-ex-141 eaecc66
* **excel:** corriger titre et description de l'exercice excel-ex-146 364f0f5
* **excel:** corriger titre et description de l'exercice excel-ex-156 c474c74
* **excel:** corriger titre et description de l'exercice excel-ex-161 c92a35b
* **excel:** corriger titre et description de l'exercice excel-ex-162 99f2e7c
* **excel:** corriger titre et description de l'exercice excel-ex-171 2dd3c79
* **excel:** corriger titre et description de l'exercice excel-ex-175 a98be06
* **excel:** corriger titre et description de l'exercice excel-ex-184 37608d8
* **excel:** corriger titre et description de l'exercice excel-ex-185 2d45b45
* **excel:** corriger titre et description de l'exercice excel-ex-186 0bd670d
* **excel:** corriger titre et description de l'exercice excel-ex-187 7c608a8
* **excel:** corriger titre et description de l'exercice excel-ex-200 302ef39
* **excel:** corriger titre et description de l'exercice excel-ex-201 6caa5ba
* **excel:** corriger titre et description de l'exercice excel-ex-202 c2f4db8
* **excel:** corriger titre et description de l'exercice excel-ex-203 98c7c92
* **excel:** corriger titre et description de l'exercice excel-ex-204 333eb7a
* **excel:** corriger titre et description de l'exercice excel-ex-205 ca7a21b
* **excel:** corriger titre et description de l'exercice excel-ex-206 91c3dfd
* **excel:** corriger titre et description de l'exercice excel-ex-207 b71d809
* **excel:** corriger titre et description de l'exercice excel-ex-208 bfddf70
* **excel:** corriger titre et description de l'exercice excel-ex-210 66d904e
* **excel:** corriger titre et description de l'exercice excel-ex-211 2f52ed7
* **excel:** corriger titre et description de l'exercice excel-ex-214 5f401c4
* **excel:** corriger titre et description de l'exercice excel-ex-216 56df216
* **excel:** corriger titre et description de l'exercice excel-ex-217 3413c11
* **excel:** corriger titre et description de l'exercice excel-ex-220 12c8efb
* **excel:** corriger titre et description de l'exercice excel-ex-226 d757ef8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-096 b62e769
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-099 56cc1e0
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-157 8a59230
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-160 bcd33f2
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-176 54f8715
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-177 f3617f6
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-178 3fcf9e9
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-179 b1899dd
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-182 72472bb
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-212 cdf8b03
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-213 44c8bf8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-215 4c6a567
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-218 89f9ba4
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-219 ff2d044
* **excel:** réécrire d'après la source les instructions génériques de 35 exercices et corriger 4 fichiers liés 2dc97ee
* **excel:** relier chaque série de saisie à son image avec des onglets ad05de9
* **excel:** relier l'étape bouton formulaire à sa fiche d'aide 477ef5d
* **excel:** reorganiser les etapes de l'exercice excel-ex-161 b3d1d7a
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie du tableau simple f8e4a04
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie et mise en couleur 2fb66e4
* **excel:** retirer les fichiers inadaptés et détailler les étapes des exercices de mise en forme 172b1db
* **excel:** retirer les fichiers inadaptés et réécrire les étapes des exercices de sélection 0871cd6
* **exercices:** masque « Activer la modification » sans fichier Office b8369ae
* **exercises:** apply coherence revision for Excel and PowerPoint ece0a7b
* **exercises:** interpret enonces without forcing downloads 175b928
* **exercises:** restore missing download assets for ex-043 ex-098 ex-115 and excel-ex-169 840f366
* **exercises:** restore missing expected visuals and add integrity tests d910948
* **feedback:** accents, cas du fichier existant et options côte à côte avec icônes 88d24f1
* **feedback:** consignes d'enregistrement pas à pas pour débutants e374797
* **powerpoint:** aligner assets et consignes sur les sources clic-formation 53003aa
* **powerpoint:** démarrer ex-001 sur PPT vierge sans fichier de travail 74f729d
* **powerpoint:** icone parasite retiree du point de depart de l'exercice 5 84536e6
* **release:** regenerer app/ apres le bump de version 5cecc91
* **ui:** afficher les titres d'étape sur une seule ligne 3c1130b
* **ui:** appliquer la typographie française autour des deux-points 6eacbe4
* **ui:** appliquer les couleurs du module Excel et PowerPoint sur la page exercice a7ec98f
* **ui:** styles des etapes du rappel de sauvegarde dans Excel et PowerPoint d856b23
* **ui:** une seule dominante de couleur par module sur la page exercice 4048cfe, closes #C43E1
* **viewer:** ameliorer bouton Dezoomer et retablir le pan a la main 155b4c8
* **viewer:** legende au-dessus, bouton Dezoomer et libelles de telechargement edcd708
* **word:** afficher les onglets de variantes d'exercice 1125955
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-053 7a1e55e
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-145 bf329ca
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-146 41283c9
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-150 c75b58c
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-203 4abfbc8
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-205 499fd75
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-211 16b6b42
* **word:** aligner le libellé de niveau sur le niveau de chaque exercice f91d5c1
* **word:** corriger description de l'exercice ex-212 ce8e4f8
* **word:** corriger description de l'exercice ex-213 8a2ca2e
* **word:** corriger images énoncé et résultat de l'exercice ex-040 7e282bd
* **word:** corriger images énoncé et résultat de l'exercice ex-096 6a28440
* **word:** corriger images énoncé et résultat de l'exercice ex-131 bf5dcd3
* **word:** corriger images énoncé et résultat de l'exercice ex-153 fd89808
* **word:** corriger images énoncé et résultat de l'exercice ex-154 19526fa
* **word:** corriger images énoncé et résultat de l'exercice ex-155 77993d3
* **word:** corriger images énoncé et résultat de l'exercice ex-156 055118f
* **word:** corriger images énoncé et résultat de l'exercice ex-157 d09f364
* **word:** corriger images énoncé et résultat de l'exercice ex-160 293068d
* **word:** corriger images énoncé et résultat de l'exercice ex-163 102bb68
* **word:** corriger images énoncé et résultat de l'exercice ex-165 fbc179a
* **word:** corriger images énoncé et résultat de l'exercice ex-166 7e05595
* **word:** corriger images énoncé et résultat de l'exercice ex-168 fa0d2f2
* **word:** corriger les fichiers et les étapes des exercices ex-048 et ex-065 b067d2e
* **word:** corriger titre et description de l'exercice ex-193 06ac4d6
* **word:** détaille les étapes de l'exercice Gérer les documents 1 0f48363
* **word:** reconstituer les consignes tronquées de 38 exercices et réécrire leurs critères en compétences 2c1881e
* **word:** réécrire d'après la source les instructions génériques de 27 exercices 3988995
* **word:** réécrire les étapes et critères de l'exercice mise en forme d'un courrier 3526185
* **word:** remettre dans les étapes les consignes rangées dans les critères de 47 exercices et réécrire les critères en compétences 15137df
* **word:** séparer consignes et critères de réussite de l'exercice raccourci clavier bd046a6
* **word:** séparer consignes et critères de réussite des exercices aligner du texte et paragraphes 160ef84

## [1.53.0](///compare/v0.1.27...v1.53.0) (2026-11-27)


### Features

* **assets:** servir les telechargements depuis GitHub Pages 211612e
* **atelier-core:** accueil graphique et page « Où j'en suis » a10fe97
* **core:** accueil dédié quand personne n'est identifié cf2f6e4
* **core:** refondre l'accueil module avec une carte unique et un fil « vous êtes ici » 77b0cb6
* **core:** simplifier le changement d'utilisateur avec un choix par carte 8f0fe71
* **core:** vérifier l'identité chaque jour et simplifier la navigation 8be8b69
* **pages:** ajouter l'apercu local du site sous /Ateliers-Bureautique 4973495
* **releases:** vue utilisateur compacte et alias do rel cdda5ee
* **ui:** ajouter les fiches d'aide « Détails » sur les étapes d'exercice b80b46b
* **user-setup:** bouton X au survol pour retirer un utilisateur de la liste 8352865
* **viewer:** etape en cours cliquable et fiche de la visionneuse 655fcc1
* **viewer:** panneau d'images et fenetre flottante pour l'ecran partage 7900ed0


### Bug Fixes

* **assets:** disambiguate controles formulaire download names 8f0b9c6
* **assets:** remap Google Drive download links 59a1209
* **ci:** chemin Git Bash construit en style Windows sur tout hote 6221b80
* **core:** afficher l'accueil du module au changement de module bbd48ac
* **core:** agrandir le texte du bouton Continuer de l'accueil 2e01a69
* **core:** aide en 3 étapes pour choisir le dossier d'un nouvel utilisateur 44913c3
* **core:** conseil « Autoriser à chaque visite » sur l'écran Qui êtes-vous 56db246
* **core:** message dédié quand l'atelier est ouvert depuis un fichier a5c7fcd
* **core:** ne plus rester bloqué quand le navigateur n'affiche pas la demande d'accès 1ddf57a
* **core:** ouvrir le choix du dossier quand l'accès enregistré échoue 91dc8c1
* **core:** ouvrir les liens internes même quand l'accès au dossier est à réautoriser 0e6d289
* **core:** sync:app garde le suffixe ?v= des scripts partages 2357211
* **excel:** aligner le libellé de niveau sur le niveau de chaque exercice 360483f
* **excel:** clarifier l'exercice formulaire de saisie et retirer l'annexe inadaptée 7420314
* **excel:** clarifier les étapes et critères des exercices de mise en forme 3 à 6 ad874bf
* **excel:** corriger description de l'exercice excel-ex-001 50fe77f
* **excel:** corriger description de l'exercice excel-ex-002 3c828d9
* **excel:** corriger description de l'exercice excel-ex-003 92c242f
* **excel:** corriger description de l'exercice excel-ex-004 2e6f7c8
* **excel:** corriger description de l'exercice excel-ex-005 872f553
* **excel:** corriger description de l'exercice excel-ex-018 b5bb6b5
* **excel:** corriger description de l'exercice excel-ex-020 40b1c16
* **excel:** corriger description de l'exercice excel-ex-021 93b482b
* **excel:** corriger description de l'exercice excel-ex-022 ed75433
* **excel:** corriger description de l'exercice excel-ex-024 72b57e0
* **excel:** corriger description de l'exercice excel-ex-025 4738586
* **excel:** corriger description de l'exercice excel-ex-026 e8ad145
* **excel:** corriger description de l'exercice excel-ex-027 7f3e9b9
* **excel:** corriger description de l'exercice excel-ex-028 7ec2909
* **excel:** corriger description de l'exercice excel-ex-036 98e5ece
* **excel:** corriger description de l'exercice excel-ex-037 b8ca700
* **excel:** corriger description de l'exercice excel-ex-038 0a80c43
* **excel:** corriger description de l'exercice excel-ex-089 0ed205d
* **excel:** corriger description de l'exercice excel-ex-090 503fc49
* **excel:** corriger description de l'exercice excel-ex-091 88721a2
* **excel:** corriger description de l'exercice excel-ex-092 3838dea
* **excel:** corriger description de l'exercice excel-ex-093 fbeb0a9
* **excel:** corriger description de l'exercice excel-ex-094 99f43bf
* **excel:** corriger description de l'exercice excel-ex-102 623d026
* **excel:** corriger description de l'exercice excel-ex-117 97a4b5c
* **excel:** corriger description de l'exercice excel-ex-118 c33c81c
* **excel:** corriger description de l'exercice excel-ex-119 d1f1614
* **excel:** corriger description de l'exercice excel-ex-135 e9b49ac
* **excel:** corriger description de l'exercice excel-ex-136 7f84f4a
* **excel:** corriger description de l'exercice excel-ex-137 13eefb6
* **excel:** corriger description de l'exercice excel-ex-138 c7fffd8
* **excel:** corriger description de l'exercice excel-ex-139 e8766c5
* **excel:** corriger description de l'exercice excel-ex-140 b8c7eb0
* **excel:** corriger description de l'exercice excel-ex-142 4976888
* **excel:** corriger description de l'exercice excel-ex-143 f396f11
* **excel:** corriger description de l'exercice excel-ex-144 f56cf14
* **excel:** corriger description de l'exercice excel-ex-145 4153636
* **excel:** corriger description de l'exercice excel-ex-147 056a766
* **excel:** corriger description de l'exercice excel-ex-148 904d829
* **excel:** corriger description de l'exercice excel-ex-149 ca3cde7
* **excel:** corriger description de l'exercice excel-ex-150 1fd200e
* **excel:** corriger description de l'exercice excel-ex-151 032061d
* **excel:** corriger description de l'exercice excel-ex-152 9a82ba3
* **excel:** corriger description de l'exercice excel-ex-155 488ec3e
* **excel:** corriger description de l'exercice excel-ex-172 ed39434
* **excel:** corriger description de l'exercice excel-ex-173 1c03ac8
* **excel:** corriger description de l'exercice excel-ex-174 e2a000b
* **excel:** corriger description de l'exercice excel-ex-183 13db86b
* **excel:** corriger description de l'exercice excel-ex-188 cd4bfd8
* **excel:** corriger description de l'exercice excel-ex-189 0fd4967
* **excel:** corriger description de l'exercice excel-ex-190 b49f7cc
* **excel:** corriger description de l'exercice excel-ex-195 b6dc2fe
* **excel:** corriger description de l'exercice excel-ex-209 e0f87cd
* **excel:** corriger description de l'exercice excel-ex-221 7f5ecff
* **excel:** corriger description de l'exercice excel-ex-222 d1039a6
* **excel:** corriger description de l'exercice excel-ex-223 b4a1925
* **excel:** corriger description de l'exercice excel-ex-224 dcf3bd9
* **excel:** corriger description de l'exercice excel-ex-225 99776ee
* **excel:** corriger description de l'exercice excel-ex-227 70efac3
* **excel:** corriger description de l'exercice excel-ex-228 780062b
* **excel:** corriger description de l'exercice excel-ex-229 5a46ead
* **excel:** corriger description de l'exercice excel-ex-230 c341cbe
* **excel:** corriger description de l'exercice excel-ex-231 342b185
* **excel:** corriger description de l'exercice excel-ex-232 96e57e9
* **excel:** corriger description de l'exercice excel-ex-233 f5ebdd9
* **excel:** corriger description de l'exercice excel-ex-234 99cda5f
* **excel:** corriger description de l'exercice excel-ex-235 7a75603
* **excel:** corriger description de l'exercice excel-ex-236 f4bc0cd
* **excel:** corriger description et images énoncé et résultat de l'exercice excel-ex-122 2d3b2e2
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-046 f0869be
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-073 80d2a8a
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-079 5956c71
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-121 06ce129
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-158 3188045
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-159 1f6d39f
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-180 fe462c8
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-181 6a58561
* **excel:** corriger les fichiers et étapes des exercices insertion de cellules et sélection non contiguë 62b09bd
* **excel:** corriger titre et description de l'exercice excel-ex-023 aad370f
* **excel:** corriger titre et description de l'exercice excel-ex-055 75efc96
* **excel:** corriger titre et description de l'exercice excel-ex-056 cf880b1
* **excel:** corriger titre et description de l'exercice excel-ex-095 48118ae
* **excel:** corriger titre et description de l'exercice excel-ex-098 1adf9aa
* **excel:** corriger titre et description de l'exercice excel-ex-100 0c5b1b5
* **excel:** corriger titre et description de l'exercice excel-ex-101 e659369
* **excel:** corriger titre et description de l'exercice excel-ex-103 bd52409
* **excel:** corriger titre et description de l'exercice excel-ex-104 4f67e76
* **excel:** corriger titre et description de l'exercice excel-ex-105 7dc9854
* **excel:** corriger titre et description de l'exercice excel-ex-106 953530a
* **excel:** corriger titre et description de l'exercice excel-ex-107 6dd90be
* **excel:** corriger titre et description de l'exercice excel-ex-108 a2540d6
* **excel:** corriger titre et description de l'exercice excel-ex-109 a87813a
* **excel:** corriger titre et description de l'exercice excel-ex-110 8bcd7db
* **excel:** corriger titre et description de l'exercice excel-ex-111 62351c6
* **excel:** corriger titre et description de l'exercice excel-ex-112 732930a
* **excel:** corriger titre et description de l'exercice excel-ex-113 ae25461
* **excel:** corriger titre et description de l'exercice excel-ex-114 a22ab7c
* **excel:** corriger titre et description de l'exercice excel-ex-115 f5d0406
* **excel:** corriger titre et description de l'exercice excel-ex-116 44c23b0
* **excel:** corriger titre et description de l'exercice excel-ex-120 1655b1b
* **excel:** corriger titre et description de l'exercice excel-ex-124 93596e1
* **excel:** corriger titre et description de l'exercice excel-ex-125 4f122fc
* **excel:** corriger titre et description de l'exercice excel-ex-141 eaecc66
* **excel:** corriger titre et description de l'exercice excel-ex-146 364f0f5
* **excel:** corriger titre et description de l'exercice excel-ex-156 c474c74
* **excel:** corriger titre et description de l'exercice excel-ex-161 c92a35b
* **excel:** corriger titre et description de l'exercice excel-ex-162 99f2e7c
* **excel:** corriger titre et description de l'exercice excel-ex-171 2dd3c79
* **excel:** corriger titre et description de l'exercice excel-ex-175 a98be06
* **excel:** corriger titre et description de l'exercice excel-ex-184 37608d8
* **excel:** corriger titre et description de l'exercice excel-ex-185 2d45b45
* **excel:** corriger titre et description de l'exercice excel-ex-186 0bd670d
* **excel:** corriger titre et description de l'exercice excel-ex-187 7c608a8
* **excel:** corriger titre et description de l'exercice excel-ex-200 302ef39
* **excel:** corriger titre et description de l'exercice excel-ex-201 6caa5ba
* **excel:** corriger titre et description de l'exercice excel-ex-202 c2f4db8
* **excel:** corriger titre et description de l'exercice excel-ex-203 98c7c92
* **excel:** corriger titre et description de l'exercice excel-ex-204 333eb7a
* **excel:** corriger titre et description de l'exercice excel-ex-205 ca7a21b
* **excel:** corriger titre et description de l'exercice excel-ex-206 91c3dfd
* **excel:** corriger titre et description de l'exercice excel-ex-207 b71d809
* **excel:** corriger titre et description de l'exercice excel-ex-208 bfddf70
* **excel:** corriger titre et description de l'exercice excel-ex-210 66d904e
* **excel:** corriger titre et description de l'exercice excel-ex-211 2f52ed7
* **excel:** corriger titre et description de l'exercice excel-ex-214 5f401c4
* **excel:** corriger titre et description de l'exercice excel-ex-216 56df216
* **excel:** corriger titre et description de l'exercice excel-ex-217 3413c11
* **excel:** corriger titre et description de l'exercice excel-ex-220 12c8efb
* **excel:** corriger titre et description de l'exercice excel-ex-226 d757ef8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-096 b62e769
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-099 56cc1e0
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-157 8a59230
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-160 bcd33f2
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-176 54f8715
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-177 f3617f6
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-178 3fcf9e9
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-179 b1899dd
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-182 72472bb
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-212 cdf8b03
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-213 44c8bf8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-215 4c6a567
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-218 89f9ba4
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-219 ff2d044
* **excel:** réécrire d'après la source les instructions génériques de 35 exercices et corriger 4 fichiers liés 2dc97ee
* **excel:** relier chaque série de saisie à son image avec des onglets ad05de9
* **excel:** relier l'étape bouton formulaire à sa fiche d'aide 477ef5d
* **excel:** reorganiser les etapes de l'exercice excel-ex-161 b3d1d7a
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie du tableau simple f8e4a04
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie et mise en couleur 2fb66e4
* **excel:** retirer les fichiers inadaptés et détailler les étapes des exercices de mise en forme 172b1db
* **excel:** retirer les fichiers inadaptés et réécrire les étapes des exercices de sélection 0871cd6
* **exercices:** masque « Activer la modification » sans fichier Office b8369ae
* **exercises:** apply coherence revision for Excel and PowerPoint ece0a7b
* **exercises:** interpret enonces without forcing downloads 175b928
* **exercises:** restore missing download assets for ex-043 ex-098 ex-115 and excel-ex-169 840f366
* **exercises:** restore missing expected visuals and add integrity tests d910948
* **feedback:** accents, cas du fichier existant et options côte à côte avec icônes 88d24f1
* **feedback:** consignes d'enregistrement pas à pas pour débutants e374797
* **powerpoint:** aligner assets et consignes sur les sources clic-formation 53003aa
* **powerpoint:** démarrer ex-001 sur PPT vierge sans fichier de travail 74f729d
* **powerpoint:** icone parasite retiree du point de depart de l'exercice 5 84536e6
* **release:** regenerer app/ apres le bump de version 5cecc91
* **ui:** afficher les titres d'étape sur une seule ligne 3c1130b
* **ui:** appliquer la typographie française autour des deux-points 6eacbe4
* **ui:** appliquer les couleurs du module Excel et PowerPoint sur la page exercice a7ec98f
* **ui:** styles des etapes du rappel de sauvegarde dans Excel et PowerPoint d856b23
* **ui:** une seule dominante de couleur par module sur la page exercice 4048cfe, closes #C43E1
* **viewer:** ameliorer bouton Dezoomer et retablir le pan a la main 155b4c8
* **viewer:** legende au-dessus, bouton Dezoomer et libelles de telechargement edcd708
* **word:** afficher les onglets de variantes d'exercice 1125955
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-053 7a1e55e
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-145 bf329ca
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-146 41283c9
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-150 c75b58c
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-203 4abfbc8
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-205 499fd75
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-211 16b6b42
* **word:** aligner le libellé de niveau sur le niveau de chaque exercice f91d5c1
* **word:** corriger description de l'exercice ex-212 ce8e4f8
* **word:** corriger description de l'exercice ex-213 8a2ca2e
* **word:** corriger images énoncé et résultat de l'exercice ex-040 7e282bd
* **word:** corriger images énoncé et résultat de l'exercice ex-096 6a28440
* **word:** corriger images énoncé et résultat de l'exercice ex-131 bf5dcd3
* **word:** corriger images énoncé et résultat de l'exercice ex-153 fd89808
* **word:** corriger images énoncé et résultat de l'exercice ex-154 19526fa
* **word:** corriger images énoncé et résultat de l'exercice ex-155 77993d3
* **word:** corriger images énoncé et résultat de l'exercice ex-156 055118f
* **word:** corriger images énoncé et résultat de l'exercice ex-157 d09f364
* **word:** corriger images énoncé et résultat de l'exercice ex-160 293068d
* **word:** corriger images énoncé et résultat de l'exercice ex-163 102bb68
* **word:** corriger images énoncé et résultat de l'exercice ex-165 fbc179a
* **word:** corriger images énoncé et résultat de l'exercice ex-166 7e05595
* **word:** corriger images énoncé et résultat de l'exercice ex-168 fa0d2f2
* **word:** corriger les fichiers et les étapes des exercices ex-048 et ex-065 b067d2e
* **word:** corriger titre et description de l'exercice ex-193 06ac4d6
* **word:** détaille les étapes de l'exercice Gérer les documents 1 0f48363
* **word:** reconstituer les consignes tronquées de 38 exercices et réécrire leurs critères en compétences 2c1881e
* **word:** réécrire d'après la source les instructions génériques de 27 exercices 3988995
* **word:** réécrire les étapes et critères de l'exercice mise en forme d'un courrier 3526185
* **word:** remettre dans les étapes les consignes rangées dans les critères de 47 exercices et réécrire les critères en compétences 15137df
* **word:** séparer consignes et critères de réussite de l'exercice raccourci clavier bd046a6
* **word:** séparer consignes et critères de réussite des exercices aligner du texte et paragraphes 160ef84

## [1.52.0](///compare/v0.1.27...v1.52.0) (2026-11-27)


### Features

* **assets:** servir les telechargements depuis GitHub Pages 211612e
* **atelier-core:** accueil graphique et page « Où j'en suis » a10fe97
* **core:** accueil dédié quand personne n'est identifié cf2f6e4
* **core:** refondre l'accueil module avec une carte unique et un fil « vous êtes ici » 77b0cb6
* **core:** simplifier le changement d'utilisateur avec un choix par carte 8f0fe71
* **core:** vérifier l'identité chaque jour et simplifier la navigation 8be8b69
* **pages:** ajouter l'apercu local du site sous /Ateliers-Bureautique 4973495
* **releases:** vue utilisateur compacte et alias do rel cdda5ee
* **ui:** ajouter les fiches d'aide « Détails » sur les étapes d'exercice b80b46b
* **user-setup:** bouton X au survol pour retirer un utilisateur de la liste 8352865
* **viewer:** etape en cours cliquable et fiche de la visionneuse 655fcc1
* **viewer:** panneau d'images et fenetre flottante pour l'ecran partage 7900ed0


### Bug Fixes

* **assets:** disambiguate controles formulaire download names 8f0b9c6
* **assets:** remap Google Drive download links 59a1209
* **ci:** chemin Git Bash construit en style Windows sur tout hote 6221b80
* **core:** afficher l'accueil du module au changement de module bbd48ac
* **core:** agrandir le texte du bouton Continuer de l'accueil 2e01a69
* **core:** aide en 3 étapes pour choisir le dossier d'un nouvel utilisateur 44913c3
* **core:** conseil « Autoriser à chaque visite » sur l'écran Qui êtes-vous 56db246
* **core:** ne plus rester bloqué quand le navigateur n'affiche pas la demande d'accès 1ddf57a
* **core:** ouvrir le choix du dossier quand l'accès enregistré échoue 91dc8c1
* **core:** ouvrir les liens internes même quand l'accès au dossier est à réautoriser 0e6d289
* **core:** sync:app garde le suffixe ?v= des scripts partages 2357211
* **excel:** aligner le libellé de niveau sur le niveau de chaque exercice 360483f
* **excel:** clarifier l'exercice formulaire de saisie et retirer l'annexe inadaptée 7420314
* **excel:** clarifier les étapes et critères des exercices de mise en forme 3 à 6 ad874bf
* **excel:** corriger description de l'exercice excel-ex-001 50fe77f
* **excel:** corriger description de l'exercice excel-ex-002 3c828d9
* **excel:** corriger description de l'exercice excel-ex-003 92c242f
* **excel:** corriger description de l'exercice excel-ex-004 2e6f7c8
* **excel:** corriger description de l'exercice excel-ex-005 872f553
* **excel:** corriger description de l'exercice excel-ex-018 b5bb6b5
* **excel:** corriger description de l'exercice excel-ex-020 40b1c16
* **excel:** corriger description de l'exercice excel-ex-021 93b482b
* **excel:** corriger description de l'exercice excel-ex-022 ed75433
* **excel:** corriger description de l'exercice excel-ex-024 72b57e0
* **excel:** corriger description de l'exercice excel-ex-025 4738586
* **excel:** corriger description de l'exercice excel-ex-026 e8ad145
* **excel:** corriger description de l'exercice excel-ex-027 7f3e9b9
* **excel:** corriger description de l'exercice excel-ex-028 7ec2909
* **excel:** corriger description de l'exercice excel-ex-036 98e5ece
* **excel:** corriger description de l'exercice excel-ex-037 b8ca700
* **excel:** corriger description de l'exercice excel-ex-038 0a80c43
* **excel:** corriger description de l'exercice excel-ex-089 0ed205d
* **excel:** corriger description de l'exercice excel-ex-090 503fc49
* **excel:** corriger description de l'exercice excel-ex-091 88721a2
* **excel:** corriger description de l'exercice excel-ex-092 3838dea
* **excel:** corriger description de l'exercice excel-ex-093 fbeb0a9
* **excel:** corriger description de l'exercice excel-ex-094 99f43bf
* **excel:** corriger description de l'exercice excel-ex-102 623d026
* **excel:** corriger description de l'exercice excel-ex-117 97a4b5c
* **excel:** corriger description de l'exercice excel-ex-118 c33c81c
* **excel:** corriger description de l'exercice excel-ex-119 d1f1614
* **excel:** corriger description de l'exercice excel-ex-135 e9b49ac
* **excel:** corriger description de l'exercice excel-ex-136 7f84f4a
* **excel:** corriger description de l'exercice excel-ex-137 13eefb6
* **excel:** corriger description de l'exercice excel-ex-138 c7fffd8
* **excel:** corriger description de l'exercice excel-ex-139 e8766c5
* **excel:** corriger description de l'exercice excel-ex-140 b8c7eb0
* **excel:** corriger description de l'exercice excel-ex-142 4976888
* **excel:** corriger description de l'exercice excel-ex-143 f396f11
* **excel:** corriger description de l'exercice excel-ex-144 f56cf14
* **excel:** corriger description de l'exercice excel-ex-145 4153636
* **excel:** corriger description de l'exercice excel-ex-147 056a766
* **excel:** corriger description de l'exercice excel-ex-148 904d829
* **excel:** corriger description de l'exercice excel-ex-149 ca3cde7
* **excel:** corriger description de l'exercice excel-ex-150 1fd200e
* **excel:** corriger description de l'exercice excel-ex-151 032061d
* **excel:** corriger description de l'exercice excel-ex-152 9a82ba3
* **excel:** corriger description de l'exercice excel-ex-155 488ec3e
* **excel:** corriger description de l'exercice excel-ex-172 ed39434
* **excel:** corriger description de l'exercice excel-ex-173 1c03ac8
* **excel:** corriger description de l'exercice excel-ex-174 e2a000b
* **excel:** corriger description de l'exercice excel-ex-183 13db86b
* **excel:** corriger description de l'exercice excel-ex-188 cd4bfd8
* **excel:** corriger description de l'exercice excel-ex-189 0fd4967
* **excel:** corriger description de l'exercice excel-ex-190 b49f7cc
* **excel:** corriger description de l'exercice excel-ex-195 b6dc2fe
* **excel:** corriger description de l'exercice excel-ex-209 e0f87cd
* **excel:** corriger description de l'exercice excel-ex-221 7f5ecff
* **excel:** corriger description de l'exercice excel-ex-222 d1039a6
* **excel:** corriger description de l'exercice excel-ex-223 b4a1925
* **excel:** corriger description de l'exercice excel-ex-224 dcf3bd9
* **excel:** corriger description de l'exercice excel-ex-225 99776ee
* **excel:** corriger description de l'exercice excel-ex-227 70efac3
* **excel:** corriger description de l'exercice excel-ex-228 780062b
* **excel:** corriger description de l'exercice excel-ex-229 5a46ead
* **excel:** corriger description de l'exercice excel-ex-230 c341cbe
* **excel:** corriger description de l'exercice excel-ex-231 342b185
* **excel:** corriger description de l'exercice excel-ex-232 96e57e9
* **excel:** corriger description de l'exercice excel-ex-233 f5ebdd9
* **excel:** corriger description de l'exercice excel-ex-234 99cda5f
* **excel:** corriger description de l'exercice excel-ex-235 7a75603
* **excel:** corriger description de l'exercice excel-ex-236 f4bc0cd
* **excel:** corriger description et images énoncé et résultat de l'exercice excel-ex-122 2d3b2e2
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-046 f0869be
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-073 80d2a8a
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-079 5956c71
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-121 06ce129
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-158 3188045
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-159 1f6d39f
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-180 fe462c8
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-181 6a58561
* **excel:** corriger les fichiers et étapes des exercices insertion de cellules et sélection non contiguë 62b09bd
* **excel:** corriger titre et description de l'exercice excel-ex-023 aad370f
* **excel:** corriger titre et description de l'exercice excel-ex-055 75efc96
* **excel:** corriger titre et description de l'exercice excel-ex-056 cf880b1
* **excel:** corriger titre et description de l'exercice excel-ex-095 48118ae
* **excel:** corriger titre et description de l'exercice excel-ex-098 1adf9aa
* **excel:** corriger titre et description de l'exercice excel-ex-100 0c5b1b5
* **excel:** corriger titre et description de l'exercice excel-ex-101 e659369
* **excel:** corriger titre et description de l'exercice excel-ex-103 bd52409
* **excel:** corriger titre et description de l'exercice excel-ex-104 4f67e76
* **excel:** corriger titre et description de l'exercice excel-ex-105 7dc9854
* **excel:** corriger titre et description de l'exercice excel-ex-106 953530a
* **excel:** corriger titre et description de l'exercice excel-ex-107 6dd90be
* **excel:** corriger titre et description de l'exercice excel-ex-108 a2540d6
* **excel:** corriger titre et description de l'exercice excel-ex-109 a87813a
* **excel:** corriger titre et description de l'exercice excel-ex-110 8bcd7db
* **excel:** corriger titre et description de l'exercice excel-ex-111 62351c6
* **excel:** corriger titre et description de l'exercice excel-ex-112 732930a
* **excel:** corriger titre et description de l'exercice excel-ex-113 ae25461
* **excel:** corriger titre et description de l'exercice excel-ex-114 a22ab7c
* **excel:** corriger titre et description de l'exercice excel-ex-115 f5d0406
* **excel:** corriger titre et description de l'exercice excel-ex-116 44c23b0
* **excel:** corriger titre et description de l'exercice excel-ex-120 1655b1b
* **excel:** corriger titre et description de l'exercice excel-ex-124 93596e1
* **excel:** corriger titre et description de l'exercice excel-ex-125 4f122fc
* **excel:** corriger titre et description de l'exercice excel-ex-141 eaecc66
* **excel:** corriger titre et description de l'exercice excel-ex-146 364f0f5
* **excel:** corriger titre et description de l'exercice excel-ex-156 c474c74
* **excel:** corriger titre et description de l'exercice excel-ex-161 c92a35b
* **excel:** corriger titre et description de l'exercice excel-ex-162 99f2e7c
* **excel:** corriger titre et description de l'exercice excel-ex-171 2dd3c79
* **excel:** corriger titre et description de l'exercice excel-ex-175 a98be06
* **excel:** corriger titre et description de l'exercice excel-ex-184 37608d8
* **excel:** corriger titre et description de l'exercice excel-ex-185 2d45b45
* **excel:** corriger titre et description de l'exercice excel-ex-186 0bd670d
* **excel:** corriger titre et description de l'exercice excel-ex-187 7c608a8
* **excel:** corriger titre et description de l'exercice excel-ex-200 302ef39
* **excel:** corriger titre et description de l'exercice excel-ex-201 6caa5ba
* **excel:** corriger titre et description de l'exercice excel-ex-202 c2f4db8
* **excel:** corriger titre et description de l'exercice excel-ex-203 98c7c92
* **excel:** corriger titre et description de l'exercice excel-ex-204 333eb7a
* **excel:** corriger titre et description de l'exercice excel-ex-205 ca7a21b
* **excel:** corriger titre et description de l'exercice excel-ex-206 91c3dfd
* **excel:** corriger titre et description de l'exercice excel-ex-207 b71d809
* **excel:** corriger titre et description de l'exercice excel-ex-208 bfddf70
* **excel:** corriger titre et description de l'exercice excel-ex-210 66d904e
* **excel:** corriger titre et description de l'exercice excel-ex-211 2f52ed7
* **excel:** corriger titre et description de l'exercice excel-ex-214 5f401c4
* **excel:** corriger titre et description de l'exercice excel-ex-216 56df216
* **excel:** corriger titre et description de l'exercice excel-ex-217 3413c11
* **excel:** corriger titre et description de l'exercice excel-ex-220 12c8efb
* **excel:** corriger titre et description de l'exercice excel-ex-226 d757ef8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-096 b62e769
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-099 56cc1e0
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-157 8a59230
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-160 bcd33f2
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-176 54f8715
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-177 f3617f6
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-178 3fcf9e9
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-179 b1899dd
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-182 72472bb
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-212 cdf8b03
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-213 44c8bf8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-215 4c6a567
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-218 89f9ba4
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-219 ff2d044
* **excel:** réécrire d'après la source les instructions génériques de 35 exercices et corriger 4 fichiers liés 2dc97ee
* **excel:** relier chaque série de saisie à son image avec des onglets ad05de9
* **excel:** relier l'étape bouton formulaire à sa fiche d'aide 477ef5d
* **excel:** reorganiser les etapes de l'exercice excel-ex-161 b3d1d7a
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie du tableau simple f8e4a04
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie et mise en couleur 2fb66e4
* **excel:** retirer les fichiers inadaptés et détailler les étapes des exercices de mise en forme 172b1db
* **excel:** retirer les fichiers inadaptés et réécrire les étapes des exercices de sélection 0871cd6
* **exercices:** masque « Activer la modification » sans fichier Office b8369ae
* **exercises:** apply coherence revision for Excel and PowerPoint ece0a7b
* **exercises:** interpret enonces without forcing downloads 175b928
* **exercises:** restore missing download assets for ex-043 ex-098 ex-115 and excel-ex-169 840f366
* **exercises:** restore missing expected visuals and add integrity tests d910948
* **feedback:** accents, cas du fichier existant et options côte à côte avec icônes 88d24f1
* **feedback:** consignes d'enregistrement pas à pas pour débutants e374797
* **powerpoint:** aligner assets et consignes sur les sources clic-formation 53003aa
* **powerpoint:** démarrer ex-001 sur PPT vierge sans fichier de travail 74f729d
* **powerpoint:** icone parasite retiree du point de depart de l'exercice 5 84536e6
* **ui:** afficher les titres d'étape sur une seule ligne 3c1130b
* **ui:** appliquer la typographie française autour des deux-points 6eacbe4
* **ui:** appliquer les couleurs du module Excel et PowerPoint sur la page exercice a7ec98f
* **ui:** styles des etapes du rappel de sauvegarde dans Excel et PowerPoint d856b23
* **ui:** une seule dominante de couleur par module sur la page exercice 4048cfe, closes #C43E1
* **viewer:** ameliorer bouton Dezoomer et retablir le pan a la main 155b4c8
* **viewer:** legende au-dessus, bouton Dezoomer et libelles de telechargement edcd708
* **word:** afficher les onglets de variantes d'exercice 1125955
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-053 7a1e55e
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-145 bf329ca
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-146 41283c9
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-150 c75b58c
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-203 4abfbc8
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-205 499fd75
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-211 16b6b42
* **word:** aligner le libellé de niveau sur le niveau de chaque exercice f91d5c1
* **word:** corriger description de l'exercice ex-212 ce8e4f8
* **word:** corriger description de l'exercice ex-213 8a2ca2e
* **word:** corriger images énoncé et résultat de l'exercice ex-040 7e282bd
* **word:** corriger images énoncé et résultat de l'exercice ex-096 6a28440
* **word:** corriger images énoncé et résultat de l'exercice ex-131 bf5dcd3
* **word:** corriger images énoncé et résultat de l'exercice ex-153 fd89808
* **word:** corriger images énoncé et résultat de l'exercice ex-154 19526fa
* **word:** corriger images énoncé et résultat de l'exercice ex-155 77993d3
* **word:** corriger images énoncé et résultat de l'exercice ex-156 055118f
* **word:** corriger images énoncé et résultat de l'exercice ex-157 d09f364
* **word:** corriger images énoncé et résultat de l'exercice ex-160 293068d
* **word:** corriger images énoncé et résultat de l'exercice ex-163 102bb68
* **word:** corriger images énoncé et résultat de l'exercice ex-165 fbc179a
* **word:** corriger images énoncé et résultat de l'exercice ex-166 7e05595
* **word:** corriger images énoncé et résultat de l'exercice ex-168 fa0d2f2
* **word:** corriger les fichiers et les étapes des exercices ex-048 et ex-065 b067d2e
* **word:** corriger titre et description de l'exercice ex-193 06ac4d6
* **word:** détaille les étapes de l'exercice Gérer les documents 1 0f48363
* **word:** reconstituer les consignes tronquées de 38 exercices et réécrire leurs critères en compétences 2c1881e
* **word:** réécrire d'après la source les instructions génériques de 27 exercices 3988995
* **word:** réécrire les étapes et critères de l'exercice mise en forme d'un courrier 3526185
* **word:** remettre dans les étapes les consignes rangées dans les critères de 47 exercices et réécrire les critères en compétences 15137df
* **word:** séparer consignes et critères de réussite de l'exercice raccourci clavier bd046a6
* **word:** séparer consignes et critères de réussite des exercices aligner du texte et paragraphes 160ef84

## [1.51.0](///compare/v0.1.27...v1.51.0) (2026-11-27)


### Features

* **assets:** servir les telechargements depuis GitHub Pages 211612e
* **atelier-core:** accueil graphique et page « Où j'en suis » a10fe97
* **core:** refondre l'accueil module avec une carte unique et un fil « vous êtes ici » 77b0cb6
* **core:** simplifier le changement d'utilisateur avec un choix par carte 8f0fe71
* **core:** vérifier l'identité chaque jour et simplifier la navigation 8be8b69
* **pages:** ajouter l'apercu local du site sous /Ateliers-Bureautique 4973495
* **releases:** vue utilisateur compacte et alias do rel cdda5ee
* **ui:** ajouter les fiches d'aide « Détails » sur les étapes d'exercice b80b46b
* **user-setup:** bouton X au survol pour retirer un utilisateur de la liste 8352865
* **viewer:** etape en cours cliquable et fiche de la visionneuse 655fcc1
* **viewer:** panneau d'images et fenetre flottante pour l'ecran partage 7900ed0


### Bug Fixes

* **assets:** disambiguate controles formulaire download names 8f0b9c6
* **assets:** remap Google Drive download links 59a1209
* **ci:** chemin Git Bash construit en style Windows sur tout hote 6221b80
* **core:** afficher l'accueil du module au changement de module bbd48ac
* **core:** agrandir le texte du bouton Continuer de l'accueil 2e01a69
* **core:** aide en 3 étapes pour choisir le dossier d'un nouvel utilisateur 44913c3
* **core:** conseil « Autoriser à chaque visite » sur l'écran Qui êtes-vous 56db246
* **core:** ne plus rester bloqué quand le navigateur n'affiche pas la demande d'accès 1ddf57a
* **core:** ouvrir le choix du dossier quand l'accès enregistré échoue 91dc8c1
* **core:** ouvrir les liens internes même quand l'accès au dossier est à réautoriser 0e6d289
* **core:** sync:app garde le suffixe ?v= des scripts partages 2357211
* **excel:** aligner le libellé de niveau sur le niveau de chaque exercice 360483f
* **excel:** clarifier l'exercice formulaire de saisie et retirer l'annexe inadaptée 7420314
* **excel:** clarifier les étapes et critères des exercices de mise en forme 3 à 6 ad874bf
* **excel:** corriger description de l'exercice excel-ex-001 50fe77f
* **excel:** corriger description de l'exercice excel-ex-002 3c828d9
* **excel:** corriger description de l'exercice excel-ex-003 92c242f
* **excel:** corriger description de l'exercice excel-ex-004 2e6f7c8
* **excel:** corriger description de l'exercice excel-ex-005 872f553
* **excel:** corriger description de l'exercice excel-ex-018 b5bb6b5
* **excel:** corriger description de l'exercice excel-ex-020 40b1c16
* **excel:** corriger description de l'exercice excel-ex-021 93b482b
* **excel:** corriger description de l'exercice excel-ex-022 ed75433
* **excel:** corriger description de l'exercice excel-ex-024 72b57e0
* **excel:** corriger description de l'exercice excel-ex-025 4738586
* **excel:** corriger description de l'exercice excel-ex-026 e8ad145
* **excel:** corriger description de l'exercice excel-ex-027 7f3e9b9
* **excel:** corriger description de l'exercice excel-ex-028 7ec2909
* **excel:** corriger description de l'exercice excel-ex-036 98e5ece
* **excel:** corriger description de l'exercice excel-ex-037 b8ca700
* **excel:** corriger description de l'exercice excel-ex-038 0a80c43
* **excel:** corriger description de l'exercice excel-ex-089 0ed205d
* **excel:** corriger description de l'exercice excel-ex-090 503fc49
* **excel:** corriger description de l'exercice excel-ex-091 88721a2
* **excel:** corriger description de l'exercice excel-ex-092 3838dea
* **excel:** corriger description de l'exercice excel-ex-093 fbeb0a9
* **excel:** corriger description de l'exercice excel-ex-094 99f43bf
* **excel:** corriger description de l'exercice excel-ex-102 623d026
* **excel:** corriger description de l'exercice excel-ex-117 97a4b5c
* **excel:** corriger description de l'exercice excel-ex-118 c33c81c
* **excel:** corriger description de l'exercice excel-ex-119 d1f1614
* **excel:** corriger description de l'exercice excel-ex-135 e9b49ac
* **excel:** corriger description de l'exercice excel-ex-136 7f84f4a
* **excel:** corriger description de l'exercice excel-ex-137 13eefb6
* **excel:** corriger description de l'exercice excel-ex-138 c7fffd8
* **excel:** corriger description de l'exercice excel-ex-139 e8766c5
* **excel:** corriger description de l'exercice excel-ex-140 b8c7eb0
* **excel:** corriger description de l'exercice excel-ex-142 4976888
* **excel:** corriger description de l'exercice excel-ex-143 f396f11
* **excel:** corriger description de l'exercice excel-ex-144 f56cf14
* **excel:** corriger description de l'exercice excel-ex-145 4153636
* **excel:** corriger description de l'exercice excel-ex-147 056a766
* **excel:** corriger description de l'exercice excel-ex-148 904d829
* **excel:** corriger description de l'exercice excel-ex-149 ca3cde7
* **excel:** corriger description de l'exercice excel-ex-150 1fd200e
* **excel:** corriger description de l'exercice excel-ex-151 032061d
* **excel:** corriger description de l'exercice excel-ex-152 9a82ba3
* **excel:** corriger description de l'exercice excel-ex-155 488ec3e
* **excel:** corriger description de l'exercice excel-ex-172 ed39434
* **excel:** corriger description de l'exercice excel-ex-173 1c03ac8
* **excel:** corriger description de l'exercice excel-ex-174 e2a000b
* **excel:** corriger description de l'exercice excel-ex-183 13db86b
* **excel:** corriger description de l'exercice excel-ex-188 cd4bfd8
* **excel:** corriger description de l'exercice excel-ex-189 0fd4967
* **excel:** corriger description de l'exercice excel-ex-190 b49f7cc
* **excel:** corriger description de l'exercice excel-ex-195 b6dc2fe
* **excel:** corriger description de l'exercice excel-ex-209 e0f87cd
* **excel:** corriger description de l'exercice excel-ex-221 7f5ecff
* **excel:** corriger description de l'exercice excel-ex-222 d1039a6
* **excel:** corriger description de l'exercice excel-ex-223 b4a1925
* **excel:** corriger description de l'exercice excel-ex-224 dcf3bd9
* **excel:** corriger description de l'exercice excel-ex-225 99776ee
* **excel:** corriger description de l'exercice excel-ex-227 70efac3
* **excel:** corriger description de l'exercice excel-ex-228 780062b
* **excel:** corriger description de l'exercice excel-ex-229 5a46ead
* **excel:** corriger description de l'exercice excel-ex-230 c341cbe
* **excel:** corriger description de l'exercice excel-ex-231 342b185
* **excel:** corriger description de l'exercice excel-ex-232 96e57e9
* **excel:** corriger description de l'exercice excel-ex-233 f5ebdd9
* **excel:** corriger description de l'exercice excel-ex-234 99cda5f
* **excel:** corriger description de l'exercice excel-ex-235 7a75603
* **excel:** corriger description de l'exercice excel-ex-236 f4bc0cd
* **excel:** corriger description et images énoncé et résultat de l'exercice excel-ex-122 2d3b2e2
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-046 f0869be
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-073 80d2a8a
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-079 5956c71
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-121 06ce129
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-158 3188045
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-159 1f6d39f
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-180 fe462c8
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-181 6a58561
* **excel:** corriger les fichiers et étapes des exercices insertion de cellules et sélection non contiguë 62b09bd
* **excel:** corriger titre et description de l'exercice excel-ex-023 aad370f
* **excel:** corriger titre et description de l'exercice excel-ex-055 75efc96
* **excel:** corriger titre et description de l'exercice excel-ex-056 cf880b1
* **excel:** corriger titre et description de l'exercice excel-ex-095 48118ae
* **excel:** corriger titre et description de l'exercice excel-ex-098 1adf9aa
* **excel:** corriger titre et description de l'exercice excel-ex-100 0c5b1b5
* **excel:** corriger titre et description de l'exercice excel-ex-101 e659369
* **excel:** corriger titre et description de l'exercice excel-ex-103 bd52409
* **excel:** corriger titre et description de l'exercice excel-ex-104 4f67e76
* **excel:** corriger titre et description de l'exercice excel-ex-105 7dc9854
* **excel:** corriger titre et description de l'exercice excel-ex-106 953530a
* **excel:** corriger titre et description de l'exercice excel-ex-107 6dd90be
* **excel:** corriger titre et description de l'exercice excel-ex-108 a2540d6
* **excel:** corriger titre et description de l'exercice excel-ex-109 a87813a
* **excel:** corriger titre et description de l'exercice excel-ex-110 8bcd7db
* **excel:** corriger titre et description de l'exercice excel-ex-111 62351c6
* **excel:** corriger titre et description de l'exercice excel-ex-112 732930a
* **excel:** corriger titre et description de l'exercice excel-ex-113 ae25461
* **excel:** corriger titre et description de l'exercice excel-ex-114 a22ab7c
* **excel:** corriger titre et description de l'exercice excel-ex-115 f5d0406
* **excel:** corriger titre et description de l'exercice excel-ex-116 44c23b0
* **excel:** corriger titre et description de l'exercice excel-ex-120 1655b1b
* **excel:** corriger titre et description de l'exercice excel-ex-124 93596e1
* **excel:** corriger titre et description de l'exercice excel-ex-125 4f122fc
* **excel:** corriger titre et description de l'exercice excel-ex-141 eaecc66
* **excel:** corriger titre et description de l'exercice excel-ex-146 364f0f5
* **excel:** corriger titre et description de l'exercice excel-ex-156 c474c74
* **excel:** corriger titre et description de l'exercice excel-ex-161 c92a35b
* **excel:** corriger titre et description de l'exercice excel-ex-162 99f2e7c
* **excel:** corriger titre et description de l'exercice excel-ex-171 2dd3c79
* **excel:** corriger titre et description de l'exercice excel-ex-175 a98be06
* **excel:** corriger titre et description de l'exercice excel-ex-184 37608d8
* **excel:** corriger titre et description de l'exercice excel-ex-185 2d45b45
* **excel:** corriger titre et description de l'exercice excel-ex-186 0bd670d
* **excel:** corriger titre et description de l'exercice excel-ex-187 7c608a8
* **excel:** corriger titre et description de l'exercice excel-ex-200 302ef39
* **excel:** corriger titre et description de l'exercice excel-ex-201 6caa5ba
* **excel:** corriger titre et description de l'exercice excel-ex-202 c2f4db8
* **excel:** corriger titre et description de l'exercice excel-ex-203 98c7c92
* **excel:** corriger titre et description de l'exercice excel-ex-204 333eb7a
* **excel:** corriger titre et description de l'exercice excel-ex-205 ca7a21b
* **excel:** corriger titre et description de l'exercice excel-ex-206 91c3dfd
* **excel:** corriger titre et description de l'exercice excel-ex-207 b71d809
* **excel:** corriger titre et description de l'exercice excel-ex-208 bfddf70
* **excel:** corriger titre et description de l'exercice excel-ex-210 66d904e
* **excel:** corriger titre et description de l'exercice excel-ex-211 2f52ed7
* **excel:** corriger titre et description de l'exercice excel-ex-214 5f401c4
* **excel:** corriger titre et description de l'exercice excel-ex-216 56df216
* **excel:** corriger titre et description de l'exercice excel-ex-217 3413c11
* **excel:** corriger titre et description de l'exercice excel-ex-220 12c8efb
* **excel:** corriger titre et description de l'exercice excel-ex-226 d757ef8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-096 b62e769
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-099 56cc1e0
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-157 8a59230
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-160 bcd33f2
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-176 54f8715
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-177 f3617f6
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-178 3fcf9e9
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-179 b1899dd
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-182 72472bb
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-212 cdf8b03
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-213 44c8bf8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-215 4c6a567
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-218 89f9ba4
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-219 ff2d044
* **excel:** réécrire d'après la source les instructions génériques de 35 exercices et corriger 4 fichiers liés 2dc97ee
* **excel:** relier chaque série de saisie à son image avec des onglets ad05de9
* **excel:** relier l'étape bouton formulaire à sa fiche d'aide 477ef5d
* **excel:** reorganiser les etapes de l'exercice excel-ex-161 b3d1d7a
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie du tableau simple f8e4a04
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie et mise en couleur 2fb66e4
* **excel:** retirer les fichiers inadaptés et détailler les étapes des exercices de mise en forme 172b1db
* **excel:** retirer les fichiers inadaptés et réécrire les étapes des exercices de sélection 0871cd6
* **exercices:** masque « Activer la modification » sans fichier Office b8369ae
* **exercises:** apply coherence revision for Excel and PowerPoint ece0a7b
* **exercises:** interpret enonces without forcing downloads 175b928
* **exercises:** restore missing download assets for ex-043 ex-098 ex-115 and excel-ex-169 840f366
* **exercises:** restore missing expected visuals and add integrity tests d910948
* **feedback:** accents, cas du fichier existant et options côte à côte avec icônes 88d24f1
* **feedback:** consignes d'enregistrement pas à pas pour débutants e374797
* **powerpoint:** aligner assets et consignes sur les sources clic-formation 53003aa
* **powerpoint:** démarrer ex-001 sur PPT vierge sans fichier de travail 74f729d
* **powerpoint:** icone parasite retiree du point de depart de l'exercice 5 84536e6
* **ui:** afficher les titres d'étape sur une seule ligne 3c1130b
* **ui:** appliquer la typographie française autour des deux-points 6eacbe4
* **ui:** appliquer les couleurs du module Excel et PowerPoint sur la page exercice a7ec98f
* **ui:** styles des etapes du rappel de sauvegarde dans Excel et PowerPoint d856b23
* **ui:** une seule dominante de couleur par module sur la page exercice 4048cfe, closes #C43E1
* **viewer:** ameliorer bouton Dezoomer et retablir le pan a la main 155b4c8
* **viewer:** legende au-dessus, bouton Dezoomer et libelles de telechargement edcd708
* **word:** afficher les onglets de variantes d'exercice 1125955
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-053 7a1e55e
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-145 bf329ca
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-146 41283c9
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-150 c75b58c
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-203 4abfbc8
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-205 499fd75
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-211 16b6b42
* **word:** aligner le libellé de niveau sur le niveau de chaque exercice f91d5c1
* **word:** corriger description de l'exercice ex-212 ce8e4f8
* **word:** corriger description de l'exercice ex-213 8a2ca2e
* **word:** corriger images énoncé et résultat de l'exercice ex-040 7e282bd
* **word:** corriger images énoncé et résultat de l'exercice ex-096 6a28440
* **word:** corriger images énoncé et résultat de l'exercice ex-131 bf5dcd3
* **word:** corriger images énoncé et résultat de l'exercice ex-153 fd89808
* **word:** corriger images énoncé et résultat de l'exercice ex-154 19526fa
* **word:** corriger images énoncé et résultat de l'exercice ex-155 77993d3
* **word:** corriger images énoncé et résultat de l'exercice ex-156 055118f
* **word:** corriger images énoncé et résultat de l'exercice ex-157 d09f364
* **word:** corriger images énoncé et résultat de l'exercice ex-160 293068d
* **word:** corriger images énoncé et résultat de l'exercice ex-163 102bb68
* **word:** corriger images énoncé et résultat de l'exercice ex-165 fbc179a
* **word:** corriger images énoncé et résultat de l'exercice ex-166 7e05595
* **word:** corriger images énoncé et résultat de l'exercice ex-168 fa0d2f2
* **word:** corriger les fichiers et les étapes des exercices ex-048 et ex-065 b067d2e
* **word:** corriger titre et description de l'exercice ex-193 06ac4d6
* **word:** détaille les étapes de l'exercice Gérer les documents 1 0f48363
* **word:** reconstituer les consignes tronquées de 38 exercices et réécrire leurs critères en compétences 2c1881e
* **word:** réécrire d'après la source les instructions génériques de 27 exercices 3988995
* **word:** réécrire les étapes et critères de l'exercice mise en forme d'un courrier 3526185
* **word:** remettre dans les étapes les consignes rangées dans les critères de 47 exercices et réécrire les critères en compétences 15137df
* **word:** séparer consignes et critères de réussite de l'exercice raccourci clavier bd046a6
* **word:** séparer consignes et critères de réussite des exercices aligner du texte et paragraphes 160ef84

## [1.50.0](///compare/v0.1.27...v1.50.0) (2026-11-27)


### Features

* **assets:** servir les telechargements depuis GitHub Pages 211612e
* **atelier-core:** accueil graphique et page « Où j'en suis » a10fe97
* **core:** refondre l'accueil module avec une carte unique et un fil « vous êtes ici » 77b0cb6
* **core:** simplifier le changement d'utilisateur avec un choix par carte 8f0fe71
* **core:** vérifier l'identité chaque jour et simplifier la navigation 8be8b69
* **pages:** ajouter l'apercu local du site sous /Ateliers-Bureautique 4973495
* **releases:** vue utilisateur compacte et alias do rel cdda5ee
* **ui:** ajouter les fiches d'aide « Détails » sur les étapes d'exercice b80b46b
* **user-setup:** bouton X au survol pour retirer un utilisateur de la liste 8352865
* **viewer:** etape en cours cliquable et fiche de la visionneuse 655fcc1
* **viewer:** panneau d'images et fenetre flottante pour l'ecran partage 7900ed0


### Bug Fixes

* **assets:** disambiguate controles formulaire download names 8f0b9c6
* **assets:** remap Google Drive download links 59a1209
* **ci:** chemin Git Bash construit en style Windows sur tout hote 6221b80
* **core:** afficher l'accueil du module au changement de module bbd48ac
* **core:** agrandir le texte du bouton Continuer de l'accueil 2e01a69
* **core:** aide en 3 étapes pour choisir le dossier d'un nouvel utilisateur 44913c3
* **core:** conseil « Autoriser à chaque visite » sur l'écran Qui êtes-vous 56db246
* **core:** ouvrir le choix du dossier quand l'accès enregistré échoue 91dc8c1
* **core:** ouvrir les liens internes même quand l'accès au dossier est à réautoriser 0e6d289
* **core:** sync:app garde le suffixe ?v= des scripts partages 2357211
* **excel:** aligner le libellé de niveau sur le niveau de chaque exercice 360483f
* **excel:** clarifier l'exercice formulaire de saisie et retirer l'annexe inadaptée 7420314
* **excel:** clarifier les étapes et critères des exercices de mise en forme 3 à 6 ad874bf
* **excel:** corriger description de l'exercice excel-ex-001 50fe77f
* **excel:** corriger description de l'exercice excel-ex-002 3c828d9
* **excel:** corriger description de l'exercice excel-ex-003 92c242f
* **excel:** corriger description de l'exercice excel-ex-004 2e6f7c8
* **excel:** corriger description de l'exercice excel-ex-005 872f553
* **excel:** corriger description de l'exercice excel-ex-018 b5bb6b5
* **excel:** corriger description de l'exercice excel-ex-020 40b1c16
* **excel:** corriger description de l'exercice excel-ex-021 93b482b
* **excel:** corriger description de l'exercice excel-ex-022 ed75433
* **excel:** corriger description de l'exercice excel-ex-024 72b57e0
* **excel:** corriger description de l'exercice excel-ex-025 4738586
* **excel:** corriger description de l'exercice excel-ex-026 e8ad145
* **excel:** corriger description de l'exercice excel-ex-027 7f3e9b9
* **excel:** corriger description de l'exercice excel-ex-028 7ec2909
* **excel:** corriger description de l'exercice excel-ex-036 98e5ece
* **excel:** corriger description de l'exercice excel-ex-037 b8ca700
* **excel:** corriger description de l'exercice excel-ex-038 0a80c43
* **excel:** corriger description de l'exercice excel-ex-089 0ed205d
* **excel:** corriger description de l'exercice excel-ex-090 503fc49
* **excel:** corriger description de l'exercice excel-ex-091 88721a2
* **excel:** corriger description de l'exercice excel-ex-092 3838dea
* **excel:** corriger description de l'exercice excel-ex-093 fbeb0a9
* **excel:** corriger description de l'exercice excel-ex-094 99f43bf
* **excel:** corriger description de l'exercice excel-ex-102 623d026
* **excel:** corriger description de l'exercice excel-ex-117 97a4b5c
* **excel:** corriger description de l'exercice excel-ex-118 c33c81c
* **excel:** corriger description de l'exercice excel-ex-119 d1f1614
* **excel:** corriger description de l'exercice excel-ex-135 e9b49ac
* **excel:** corriger description de l'exercice excel-ex-136 7f84f4a
* **excel:** corriger description de l'exercice excel-ex-137 13eefb6
* **excel:** corriger description de l'exercice excel-ex-138 c7fffd8
* **excel:** corriger description de l'exercice excel-ex-139 e8766c5
* **excel:** corriger description de l'exercice excel-ex-140 b8c7eb0
* **excel:** corriger description de l'exercice excel-ex-142 4976888
* **excel:** corriger description de l'exercice excel-ex-143 f396f11
* **excel:** corriger description de l'exercice excel-ex-144 f56cf14
* **excel:** corriger description de l'exercice excel-ex-145 4153636
* **excel:** corriger description de l'exercice excel-ex-147 056a766
* **excel:** corriger description de l'exercice excel-ex-148 904d829
* **excel:** corriger description de l'exercice excel-ex-149 ca3cde7
* **excel:** corriger description de l'exercice excel-ex-150 1fd200e
* **excel:** corriger description de l'exercice excel-ex-151 032061d
* **excel:** corriger description de l'exercice excel-ex-152 9a82ba3
* **excel:** corriger description de l'exercice excel-ex-155 488ec3e
* **excel:** corriger description de l'exercice excel-ex-172 ed39434
* **excel:** corriger description de l'exercice excel-ex-173 1c03ac8
* **excel:** corriger description de l'exercice excel-ex-174 e2a000b
* **excel:** corriger description de l'exercice excel-ex-183 13db86b
* **excel:** corriger description de l'exercice excel-ex-188 cd4bfd8
* **excel:** corriger description de l'exercice excel-ex-189 0fd4967
* **excel:** corriger description de l'exercice excel-ex-190 b49f7cc
* **excel:** corriger description de l'exercice excel-ex-195 b6dc2fe
* **excel:** corriger description de l'exercice excel-ex-209 e0f87cd
* **excel:** corriger description de l'exercice excel-ex-221 7f5ecff
* **excel:** corriger description de l'exercice excel-ex-222 d1039a6
* **excel:** corriger description de l'exercice excel-ex-223 b4a1925
* **excel:** corriger description de l'exercice excel-ex-224 dcf3bd9
* **excel:** corriger description de l'exercice excel-ex-225 99776ee
* **excel:** corriger description de l'exercice excel-ex-227 70efac3
* **excel:** corriger description de l'exercice excel-ex-228 780062b
* **excel:** corriger description de l'exercice excel-ex-229 5a46ead
* **excel:** corriger description de l'exercice excel-ex-230 c341cbe
* **excel:** corriger description de l'exercice excel-ex-231 342b185
* **excel:** corriger description de l'exercice excel-ex-232 96e57e9
* **excel:** corriger description de l'exercice excel-ex-233 f5ebdd9
* **excel:** corriger description de l'exercice excel-ex-234 99cda5f
* **excel:** corriger description de l'exercice excel-ex-235 7a75603
* **excel:** corriger description de l'exercice excel-ex-236 f4bc0cd
* **excel:** corriger description et images énoncé et résultat de l'exercice excel-ex-122 2d3b2e2
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-046 f0869be
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-073 80d2a8a
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-079 5956c71
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-121 06ce129
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-158 3188045
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-159 1f6d39f
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-180 fe462c8
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-181 6a58561
* **excel:** corriger les fichiers et étapes des exercices insertion de cellules et sélection non contiguë 62b09bd
* **excel:** corriger titre et description de l'exercice excel-ex-023 aad370f
* **excel:** corriger titre et description de l'exercice excel-ex-055 75efc96
* **excel:** corriger titre et description de l'exercice excel-ex-056 cf880b1
* **excel:** corriger titre et description de l'exercice excel-ex-095 48118ae
* **excel:** corriger titre et description de l'exercice excel-ex-098 1adf9aa
* **excel:** corriger titre et description de l'exercice excel-ex-100 0c5b1b5
* **excel:** corriger titre et description de l'exercice excel-ex-101 e659369
* **excel:** corriger titre et description de l'exercice excel-ex-103 bd52409
* **excel:** corriger titre et description de l'exercice excel-ex-104 4f67e76
* **excel:** corriger titre et description de l'exercice excel-ex-105 7dc9854
* **excel:** corriger titre et description de l'exercice excel-ex-106 953530a
* **excel:** corriger titre et description de l'exercice excel-ex-107 6dd90be
* **excel:** corriger titre et description de l'exercice excel-ex-108 a2540d6
* **excel:** corriger titre et description de l'exercice excel-ex-109 a87813a
* **excel:** corriger titre et description de l'exercice excel-ex-110 8bcd7db
* **excel:** corriger titre et description de l'exercice excel-ex-111 62351c6
* **excel:** corriger titre et description de l'exercice excel-ex-112 732930a
* **excel:** corriger titre et description de l'exercice excel-ex-113 ae25461
* **excel:** corriger titre et description de l'exercice excel-ex-114 a22ab7c
* **excel:** corriger titre et description de l'exercice excel-ex-115 f5d0406
* **excel:** corriger titre et description de l'exercice excel-ex-116 44c23b0
* **excel:** corriger titre et description de l'exercice excel-ex-120 1655b1b
* **excel:** corriger titre et description de l'exercice excel-ex-124 93596e1
* **excel:** corriger titre et description de l'exercice excel-ex-125 4f122fc
* **excel:** corriger titre et description de l'exercice excel-ex-141 eaecc66
* **excel:** corriger titre et description de l'exercice excel-ex-146 364f0f5
* **excel:** corriger titre et description de l'exercice excel-ex-156 c474c74
* **excel:** corriger titre et description de l'exercice excel-ex-161 c92a35b
* **excel:** corriger titre et description de l'exercice excel-ex-162 99f2e7c
* **excel:** corriger titre et description de l'exercice excel-ex-171 2dd3c79
* **excel:** corriger titre et description de l'exercice excel-ex-175 a98be06
* **excel:** corriger titre et description de l'exercice excel-ex-184 37608d8
* **excel:** corriger titre et description de l'exercice excel-ex-185 2d45b45
* **excel:** corriger titre et description de l'exercice excel-ex-186 0bd670d
* **excel:** corriger titre et description de l'exercice excel-ex-187 7c608a8
* **excel:** corriger titre et description de l'exercice excel-ex-200 302ef39
* **excel:** corriger titre et description de l'exercice excel-ex-201 6caa5ba
* **excel:** corriger titre et description de l'exercice excel-ex-202 c2f4db8
* **excel:** corriger titre et description de l'exercice excel-ex-203 98c7c92
* **excel:** corriger titre et description de l'exercice excel-ex-204 333eb7a
* **excel:** corriger titre et description de l'exercice excel-ex-205 ca7a21b
* **excel:** corriger titre et description de l'exercice excel-ex-206 91c3dfd
* **excel:** corriger titre et description de l'exercice excel-ex-207 b71d809
* **excel:** corriger titre et description de l'exercice excel-ex-208 bfddf70
* **excel:** corriger titre et description de l'exercice excel-ex-210 66d904e
* **excel:** corriger titre et description de l'exercice excel-ex-211 2f52ed7
* **excel:** corriger titre et description de l'exercice excel-ex-214 5f401c4
* **excel:** corriger titre et description de l'exercice excel-ex-216 56df216
* **excel:** corriger titre et description de l'exercice excel-ex-217 3413c11
* **excel:** corriger titre et description de l'exercice excel-ex-220 12c8efb
* **excel:** corriger titre et description de l'exercice excel-ex-226 d757ef8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-096 b62e769
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-099 56cc1e0
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-157 8a59230
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-160 bcd33f2
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-176 54f8715
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-177 f3617f6
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-178 3fcf9e9
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-179 b1899dd
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-182 72472bb
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-212 cdf8b03
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-213 44c8bf8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-215 4c6a567
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-218 89f9ba4
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-219 ff2d044
* **excel:** réécrire d'après la source les instructions génériques de 35 exercices et corriger 4 fichiers liés 2dc97ee
* **excel:** relier chaque série de saisie à son image avec des onglets ad05de9
* **excel:** relier l'étape bouton formulaire à sa fiche d'aide 477ef5d
* **excel:** reorganiser les etapes de l'exercice excel-ex-161 b3d1d7a
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie du tableau simple f8e4a04
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie et mise en couleur 2fb66e4
* **excel:** retirer les fichiers inadaptés et détailler les étapes des exercices de mise en forme 172b1db
* **excel:** retirer les fichiers inadaptés et réécrire les étapes des exercices de sélection 0871cd6
* **exercices:** masque « Activer la modification » sans fichier Office b8369ae
* **exercises:** apply coherence revision for Excel and PowerPoint ece0a7b
* **exercises:** interpret enonces without forcing downloads 175b928
* **exercises:** restore missing download assets for ex-043 ex-098 ex-115 and excel-ex-169 840f366
* **exercises:** restore missing expected visuals and add integrity tests d910948
* **feedback:** accents, cas du fichier existant et options côte à côte avec icônes 88d24f1
* **feedback:** consignes d'enregistrement pas à pas pour débutants e374797
* **powerpoint:** aligner assets et consignes sur les sources clic-formation 53003aa
* **powerpoint:** démarrer ex-001 sur PPT vierge sans fichier de travail 74f729d
* **powerpoint:** icone parasite retiree du point de depart de l'exercice 5 84536e6
* **ui:** afficher les titres d'étape sur une seule ligne 3c1130b
* **ui:** appliquer la typographie française autour des deux-points 6eacbe4
* **ui:** appliquer les couleurs du module Excel et PowerPoint sur la page exercice a7ec98f
* **ui:** styles des etapes du rappel de sauvegarde dans Excel et PowerPoint d856b23
* **ui:** une seule dominante de couleur par module sur la page exercice 4048cfe, closes #C43E1
* **viewer:** ameliorer bouton Dezoomer et retablir le pan a la main 155b4c8
* **viewer:** legende au-dessus, bouton Dezoomer et libelles de telechargement edcd708
* **word:** afficher les onglets de variantes d'exercice 1125955
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-053 7a1e55e
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-145 bf329ca
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-146 41283c9
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-150 c75b58c
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-203 4abfbc8
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-205 499fd75
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-211 16b6b42
* **word:** aligner le libellé de niveau sur le niveau de chaque exercice f91d5c1
* **word:** corriger description de l'exercice ex-212 ce8e4f8
* **word:** corriger description de l'exercice ex-213 8a2ca2e
* **word:** corriger images énoncé et résultat de l'exercice ex-040 7e282bd
* **word:** corriger images énoncé et résultat de l'exercice ex-096 6a28440
* **word:** corriger images énoncé et résultat de l'exercice ex-131 bf5dcd3
* **word:** corriger images énoncé et résultat de l'exercice ex-153 fd89808
* **word:** corriger images énoncé et résultat de l'exercice ex-154 19526fa
* **word:** corriger images énoncé et résultat de l'exercice ex-155 77993d3
* **word:** corriger images énoncé et résultat de l'exercice ex-156 055118f
* **word:** corriger images énoncé et résultat de l'exercice ex-157 d09f364
* **word:** corriger images énoncé et résultat de l'exercice ex-160 293068d
* **word:** corriger images énoncé et résultat de l'exercice ex-163 102bb68
* **word:** corriger images énoncé et résultat de l'exercice ex-165 fbc179a
* **word:** corriger images énoncé et résultat de l'exercice ex-166 7e05595
* **word:** corriger images énoncé et résultat de l'exercice ex-168 fa0d2f2
* **word:** corriger les fichiers et les étapes des exercices ex-048 et ex-065 b067d2e
* **word:** corriger titre et description de l'exercice ex-193 06ac4d6
* **word:** détaille les étapes de l'exercice Gérer les documents 1 0f48363
* **word:** reconstituer les consignes tronquées de 38 exercices et réécrire leurs critères en compétences 2c1881e
* **word:** réécrire d'après la source les instructions génériques de 27 exercices 3988995
* **word:** réécrire les étapes et critères de l'exercice mise en forme d'un courrier 3526185
* **word:** remettre dans les étapes les consignes rangées dans les critères de 47 exercices et réécrire les critères en compétences 15137df
* **word:** séparer consignes et critères de réussite de l'exercice raccourci clavier bd046a6
* **word:** séparer consignes et critères de réussite des exercices aligner du texte et paragraphes 160ef84

## [1.49.0](///compare/v0.1.27...v1.49.0) (2026-11-05)


### Features

* **assets:** servir les telechargements depuis GitHub Pages 211612e
* **atelier-core:** accueil graphique et page « Où j'en suis » a10fe97
* **core:** refondre l'accueil module avec une carte unique et un fil « vous êtes ici » 77b0cb6
* **core:** simplifier le changement d'utilisateur avec un choix par carte 8f0fe71
* **core:** vérifier l'identité chaque jour et simplifier la navigation 8be8b69
* **pages:** ajouter l'apercu local du site sous /Ateliers-Bureautique 4973495
* **releases:** vue utilisateur compacte et alias do rel cdda5ee
* **ui:** ajouter les fiches d'aide « Détails » sur les étapes d'exercice b80b46b
* **user-setup:** bouton X au survol pour retirer un utilisateur de la liste 8352865
* **viewer:** etape en cours cliquable et fiche de la visionneuse 655fcc1
* **viewer:** panneau d'images et fenetre flottante pour l'ecran partage 7900ed0


### Bug Fixes

* **assets:** disambiguate controles formulaire download names 8f0b9c6
* **assets:** remap Google Drive download links 59a1209
* **ci:** chemin Git Bash construit en style Windows sur tout hote 6221b80
* **core:** afficher l'accueil du module au changement de module bbd48ac
* **core:** agrandir le texte du bouton Continuer de l'accueil 2e01a69
* **core:** aide en 3 étapes pour choisir le dossier d'un nouvel utilisateur 44913c3
* **core:** conseil « Autoriser à chaque visite » sur l'écran Qui êtes-vous 56db246
* **core:** ouvrir les liens internes même quand l'accès au dossier est à réautoriser 0e6d289
* **core:** sync:app garde le suffixe ?v= des scripts partages 2357211
* **excel:** aligner le libellé de niveau sur le niveau de chaque exercice 360483f
* **excel:** clarifier l'exercice formulaire de saisie et retirer l'annexe inadaptée 7420314
* **excel:** clarifier les étapes et critères des exercices de mise en forme 3 à 6 ad874bf
* **excel:** corriger description de l'exercice excel-ex-001 50fe77f
* **excel:** corriger description de l'exercice excel-ex-002 3c828d9
* **excel:** corriger description de l'exercice excel-ex-003 92c242f
* **excel:** corriger description de l'exercice excel-ex-004 2e6f7c8
* **excel:** corriger description de l'exercice excel-ex-005 872f553
* **excel:** corriger description de l'exercice excel-ex-018 b5bb6b5
* **excel:** corriger description de l'exercice excel-ex-020 40b1c16
* **excel:** corriger description de l'exercice excel-ex-021 93b482b
* **excel:** corriger description de l'exercice excel-ex-022 ed75433
* **excel:** corriger description de l'exercice excel-ex-024 72b57e0
* **excel:** corriger description de l'exercice excel-ex-025 4738586
* **excel:** corriger description de l'exercice excel-ex-026 e8ad145
* **excel:** corriger description de l'exercice excel-ex-027 7f3e9b9
* **excel:** corriger description de l'exercice excel-ex-028 7ec2909
* **excel:** corriger description de l'exercice excel-ex-036 98e5ece
* **excel:** corriger description de l'exercice excel-ex-037 b8ca700
* **excel:** corriger description de l'exercice excel-ex-038 0a80c43
* **excel:** corriger description de l'exercice excel-ex-089 0ed205d
* **excel:** corriger description de l'exercice excel-ex-090 503fc49
* **excel:** corriger description de l'exercice excel-ex-091 88721a2
* **excel:** corriger description de l'exercice excel-ex-092 3838dea
* **excel:** corriger description de l'exercice excel-ex-093 fbeb0a9
* **excel:** corriger description de l'exercice excel-ex-094 99f43bf
* **excel:** corriger description de l'exercice excel-ex-102 623d026
* **excel:** corriger description de l'exercice excel-ex-117 97a4b5c
* **excel:** corriger description de l'exercice excel-ex-118 c33c81c
* **excel:** corriger description de l'exercice excel-ex-119 d1f1614
* **excel:** corriger description de l'exercice excel-ex-135 e9b49ac
* **excel:** corriger description de l'exercice excel-ex-136 7f84f4a
* **excel:** corriger description de l'exercice excel-ex-137 13eefb6
* **excel:** corriger description de l'exercice excel-ex-138 c7fffd8
* **excel:** corriger description de l'exercice excel-ex-139 e8766c5
* **excel:** corriger description de l'exercice excel-ex-140 b8c7eb0
* **excel:** corriger description de l'exercice excel-ex-142 4976888
* **excel:** corriger description de l'exercice excel-ex-143 f396f11
* **excel:** corriger description de l'exercice excel-ex-144 f56cf14
* **excel:** corriger description de l'exercice excel-ex-145 4153636
* **excel:** corriger description de l'exercice excel-ex-147 056a766
* **excel:** corriger description de l'exercice excel-ex-148 904d829
* **excel:** corriger description de l'exercice excel-ex-149 ca3cde7
* **excel:** corriger description de l'exercice excel-ex-150 1fd200e
* **excel:** corriger description de l'exercice excel-ex-151 032061d
* **excel:** corriger description de l'exercice excel-ex-152 9a82ba3
* **excel:** corriger description de l'exercice excel-ex-155 488ec3e
* **excel:** corriger description de l'exercice excel-ex-172 ed39434
* **excel:** corriger description de l'exercice excel-ex-173 1c03ac8
* **excel:** corriger description de l'exercice excel-ex-174 e2a000b
* **excel:** corriger description de l'exercice excel-ex-183 13db86b
* **excel:** corriger description de l'exercice excel-ex-188 cd4bfd8
* **excel:** corriger description de l'exercice excel-ex-189 0fd4967
* **excel:** corriger description de l'exercice excel-ex-190 b49f7cc
* **excel:** corriger description de l'exercice excel-ex-195 b6dc2fe
* **excel:** corriger description de l'exercice excel-ex-209 e0f87cd
* **excel:** corriger description de l'exercice excel-ex-221 7f5ecff
* **excel:** corriger description de l'exercice excel-ex-222 d1039a6
* **excel:** corriger description de l'exercice excel-ex-223 b4a1925
* **excel:** corriger description de l'exercice excel-ex-224 dcf3bd9
* **excel:** corriger description de l'exercice excel-ex-225 99776ee
* **excel:** corriger description de l'exercice excel-ex-227 70efac3
* **excel:** corriger description de l'exercice excel-ex-228 780062b
* **excel:** corriger description de l'exercice excel-ex-229 5a46ead
* **excel:** corriger description de l'exercice excel-ex-230 c341cbe
* **excel:** corriger description de l'exercice excel-ex-231 342b185
* **excel:** corriger description de l'exercice excel-ex-232 96e57e9
* **excel:** corriger description de l'exercice excel-ex-233 f5ebdd9
* **excel:** corriger description de l'exercice excel-ex-234 99cda5f
* **excel:** corriger description de l'exercice excel-ex-235 7a75603
* **excel:** corriger description de l'exercice excel-ex-236 f4bc0cd
* **excel:** corriger description et images énoncé et résultat de l'exercice excel-ex-122 2d3b2e2
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-046 f0869be
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-073 80d2a8a
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-079 5956c71
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-121 06ce129
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-158 3188045
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-159 1f6d39f
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-180 fe462c8
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-181 6a58561
* **excel:** corriger les fichiers et étapes des exercices insertion de cellules et sélection non contiguë 62b09bd
* **excel:** corriger titre et description de l'exercice excel-ex-023 aad370f
* **excel:** corriger titre et description de l'exercice excel-ex-055 75efc96
* **excel:** corriger titre et description de l'exercice excel-ex-056 cf880b1
* **excel:** corriger titre et description de l'exercice excel-ex-095 48118ae
* **excel:** corriger titre et description de l'exercice excel-ex-098 1adf9aa
* **excel:** corriger titre et description de l'exercice excel-ex-100 0c5b1b5
* **excel:** corriger titre et description de l'exercice excel-ex-101 e659369
* **excel:** corriger titre et description de l'exercice excel-ex-103 bd52409
* **excel:** corriger titre et description de l'exercice excel-ex-104 4f67e76
* **excel:** corriger titre et description de l'exercice excel-ex-105 7dc9854
* **excel:** corriger titre et description de l'exercice excel-ex-106 953530a
* **excel:** corriger titre et description de l'exercice excel-ex-107 6dd90be
* **excel:** corriger titre et description de l'exercice excel-ex-108 a2540d6
* **excel:** corriger titre et description de l'exercice excel-ex-109 a87813a
* **excel:** corriger titre et description de l'exercice excel-ex-110 8bcd7db
* **excel:** corriger titre et description de l'exercice excel-ex-111 62351c6
* **excel:** corriger titre et description de l'exercice excel-ex-112 732930a
* **excel:** corriger titre et description de l'exercice excel-ex-113 ae25461
* **excel:** corriger titre et description de l'exercice excel-ex-114 a22ab7c
* **excel:** corriger titre et description de l'exercice excel-ex-115 f5d0406
* **excel:** corriger titre et description de l'exercice excel-ex-116 44c23b0
* **excel:** corriger titre et description de l'exercice excel-ex-120 1655b1b
* **excel:** corriger titre et description de l'exercice excel-ex-124 93596e1
* **excel:** corriger titre et description de l'exercice excel-ex-125 4f122fc
* **excel:** corriger titre et description de l'exercice excel-ex-141 eaecc66
* **excel:** corriger titre et description de l'exercice excel-ex-146 364f0f5
* **excel:** corriger titre et description de l'exercice excel-ex-156 c474c74
* **excel:** corriger titre et description de l'exercice excel-ex-161 c92a35b
* **excel:** corriger titre et description de l'exercice excel-ex-162 99f2e7c
* **excel:** corriger titre et description de l'exercice excel-ex-171 2dd3c79
* **excel:** corriger titre et description de l'exercice excel-ex-175 a98be06
* **excel:** corriger titre et description de l'exercice excel-ex-184 37608d8
* **excel:** corriger titre et description de l'exercice excel-ex-185 2d45b45
* **excel:** corriger titre et description de l'exercice excel-ex-186 0bd670d
* **excel:** corriger titre et description de l'exercice excel-ex-187 7c608a8
* **excel:** corriger titre et description de l'exercice excel-ex-200 302ef39
* **excel:** corriger titre et description de l'exercice excel-ex-201 6caa5ba
* **excel:** corriger titre et description de l'exercice excel-ex-202 c2f4db8
* **excel:** corriger titre et description de l'exercice excel-ex-203 98c7c92
* **excel:** corriger titre et description de l'exercice excel-ex-204 333eb7a
* **excel:** corriger titre et description de l'exercice excel-ex-205 ca7a21b
* **excel:** corriger titre et description de l'exercice excel-ex-206 91c3dfd
* **excel:** corriger titre et description de l'exercice excel-ex-207 b71d809
* **excel:** corriger titre et description de l'exercice excel-ex-208 bfddf70
* **excel:** corriger titre et description de l'exercice excel-ex-210 66d904e
* **excel:** corriger titre et description de l'exercice excel-ex-211 2f52ed7
* **excel:** corriger titre et description de l'exercice excel-ex-214 5f401c4
* **excel:** corriger titre et description de l'exercice excel-ex-216 56df216
* **excel:** corriger titre et description de l'exercice excel-ex-217 3413c11
* **excel:** corriger titre et description de l'exercice excel-ex-220 12c8efb
* **excel:** corriger titre et description de l'exercice excel-ex-226 d757ef8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-096 b62e769
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-099 56cc1e0
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-157 8a59230
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-160 bcd33f2
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-176 54f8715
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-177 f3617f6
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-178 3fcf9e9
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-179 b1899dd
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-182 72472bb
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-212 cdf8b03
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-213 44c8bf8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-215 4c6a567
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-218 89f9ba4
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-219 ff2d044
* **excel:** réécrire d'après la source les instructions génériques de 35 exercices et corriger 4 fichiers liés 2dc97ee
* **excel:** relier chaque série de saisie à son image avec des onglets ad05de9
* **excel:** relier l'étape bouton formulaire à sa fiche d'aide 477ef5d
* **excel:** reorganiser les etapes de l'exercice excel-ex-161 b3d1d7a
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie du tableau simple f8e4a04
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie et mise en couleur 2fb66e4
* **excel:** retirer les fichiers inadaptés et détailler les étapes des exercices de mise en forme 172b1db
* **excel:** retirer les fichiers inadaptés et réécrire les étapes des exercices de sélection 0871cd6
* **exercices:** masque « Activer la modification » sans fichier Office b8369ae
* **exercises:** apply coherence revision for Excel and PowerPoint ece0a7b
* **exercises:** interpret enonces without forcing downloads 175b928
* **exercises:** restore missing download assets for ex-043 ex-098 ex-115 and excel-ex-169 840f366
* **exercises:** restore missing expected visuals and add integrity tests d910948
* **feedback:** accents, cas du fichier existant et options côte à côte avec icônes 88d24f1
* **feedback:** consignes d'enregistrement pas à pas pour débutants e374797
* **powerpoint:** aligner assets et consignes sur les sources clic-formation 53003aa
* **powerpoint:** démarrer ex-001 sur PPT vierge sans fichier de travail 74f729d
* **powerpoint:** icone parasite retiree du point de depart de l'exercice 5 84536e6
* **ui:** afficher les titres d'étape sur une seule ligne 3c1130b
* **ui:** appliquer la typographie française autour des deux-points 6eacbe4
* **ui:** appliquer les couleurs du module Excel et PowerPoint sur la page exercice a7ec98f
* **ui:** styles des etapes du rappel de sauvegarde dans Excel et PowerPoint d856b23
* **ui:** une seule dominante de couleur par module sur la page exercice 4048cfe, closes #C43E1
* **viewer:** ameliorer bouton Dezoomer et retablir le pan a la main 155b4c8
* **viewer:** legende au-dessus, bouton Dezoomer et libelles de telechargement edcd708
* **word:** afficher les onglets de variantes d'exercice 1125955
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-053 7a1e55e
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-145 bf329ca
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-146 41283c9
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-150 c75b58c
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-203 4abfbc8
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-205 499fd75
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-211 16b6b42
* **word:** aligner le libellé de niveau sur le niveau de chaque exercice f91d5c1
* **word:** corriger description de l'exercice ex-212 ce8e4f8
* **word:** corriger description de l'exercice ex-213 8a2ca2e
* **word:** corriger images énoncé et résultat de l'exercice ex-040 7e282bd
* **word:** corriger images énoncé et résultat de l'exercice ex-096 6a28440
* **word:** corriger images énoncé et résultat de l'exercice ex-131 bf5dcd3
* **word:** corriger images énoncé et résultat de l'exercice ex-153 fd89808
* **word:** corriger images énoncé et résultat de l'exercice ex-154 19526fa
* **word:** corriger images énoncé et résultat de l'exercice ex-155 77993d3
* **word:** corriger images énoncé et résultat de l'exercice ex-156 055118f
* **word:** corriger images énoncé et résultat de l'exercice ex-157 d09f364
* **word:** corriger images énoncé et résultat de l'exercice ex-160 293068d
* **word:** corriger images énoncé et résultat de l'exercice ex-163 102bb68
* **word:** corriger images énoncé et résultat de l'exercice ex-165 fbc179a
* **word:** corriger images énoncé et résultat de l'exercice ex-166 7e05595
* **word:** corriger images énoncé et résultat de l'exercice ex-168 fa0d2f2
* **word:** corriger les fichiers et les étapes des exercices ex-048 et ex-065 b067d2e
* **word:** corriger titre et description de l'exercice ex-193 06ac4d6
* **word:** détaille les étapes de l'exercice Gérer les documents 1 0f48363
* **word:** reconstituer les consignes tronquées de 38 exercices et réécrire leurs critères en compétences 2c1881e
* **word:** réécrire d'après la source les instructions génériques de 27 exercices 3988995
* **word:** réécrire les étapes et critères de l'exercice mise en forme d'un courrier 3526185
* **word:** remettre dans les étapes les consignes rangées dans les critères de 47 exercices et réécrire les critères en compétences 15137df
* **word:** séparer consignes et critères de réussite de l'exercice raccourci clavier bd046a6
* **word:** séparer consignes et critères de réussite des exercices aligner du texte et paragraphes 160ef84

## [1.48.0](///compare/v0.1.27...v1.48.0) (2026-11-04)


### Features

* **assets:** servir les telechargements depuis GitHub Pages 211612e
* **atelier-core:** accueil graphique et page « Où j'en suis » a10fe97
* **core:** refondre l'accueil module avec une carte unique et un fil « vous êtes ici » 77b0cb6
* **core:** simplifier le changement d'utilisateur avec un choix par carte 8f0fe71
* **core:** vérifier l'identité chaque jour et simplifier la navigation 8be8b69
* **pages:** ajouter l'apercu local du site sous /Ateliers-Bureautique 4973495
* **releases:** vue utilisateur compacte et alias do rel cdda5ee
* **ui:** ajouter les fiches d'aide « Détails » sur les étapes d'exercice b80b46b
* **user-setup:** bouton X au survol pour retirer un utilisateur de la liste 8352865
* **viewer:** etape en cours cliquable et fiche de la visionneuse 655fcc1
* **viewer:** panneau d'images et fenetre flottante pour l'ecran partage 7900ed0


### Bug Fixes

* **assets:** disambiguate controles formulaire download names 8f0b9c6
* **assets:** remap Google Drive download links 59a1209
* **core:** afficher l'accueil du module au changement de module bbd48ac
* **core:** agrandir le texte du bouton Continuer de l'accueil 2e01a69
* **core:** ouvrir les liens internes même quand l'accès au dossier est à réautoriser 0e6d289
* **excel:** aligner le libellé de niveau sur le niveau de chaque exercice 360483f
* **excel:** clarifier l'exercice formulaire de saisie et retirer l'annexe inadaptée 7420314
* **excel:** clarifier les étapes et critères des exercices de mise en forme 3 à 6 ad874bf
* **excel:** corriger description de l'exercice excel-ex-001 50fe77f
* **excel:** corriger description de l'exercice excel-ex-002 3c828d9
* **excel:** corriger description de l'exercice excel-ex-003 92c242f
* **excel:** corriger description de l'exercice excel-ex-004 2e6f7c8
* **excel:** corriger description de l'exercice excel-ex-005 872f553
* **excel:** corriger description de l'exercice excel-ex-018 b5bb6b5
* **excel:** corriger description de l'exercice excel-ex-020 40b1c16
* **excel:** corriger description de l'exercice excel-ex-021 93b482b
* **excel:** corriger description de l'exercice excel-ex-022 ed75433
* **excel:** corriger description de l'exercice excel-ex-024 72b57e0
* **excel:** corriger description de l'exercice excel-ex-025 4738586
* **excel:** corriger description de l'exercice excel-ex-026 e8ad145
* **excel:** corriger description de l'exercice excel-ex-027 7f3e9b9
* **excel:** corriger description de l'exercice excel-ex-028 7ec2909
* **excel:** corriger description de l'exercice excel-ex-036 98e5ece
* **excel:** corriger description de l'exercice excel-ex-037 b8ca700
* **excel:** corriger description de l'exercice excel-ex-038 0a80c43
* **excel:** corriger description de l'exercice excel-ex-089 0ed205d
* **excel:** corriger description de l'exercice excel-ex-090 503fc49
* **excel:** corriger description de l'exercice excel-ex-091 88721a2
* **excel:** corriger description de l'exercice excel-ex-092 3838dea
* **excel:** corriger description de l'exercice excel-ex-093 fbeb0a9
* **excel:** corriger description de l'exercice excel-ex-094 99f43bf
* **excel:** corriger description de l'exercice excel-ex-102 623d026
* **excel:** corriger description de l'exercice excel-ex-117 97a4b5c
* **excel:** corriger description de l'exercice excel-ex-118 c33c81c
* **excel:** corriger description de l'exercice excel-ex-119 d1f1614
* **excel:** corriger description de l'exercice excel-ex-135 e9b49ac
* **excel:** corriger description de l'exercice excel-ex-136 7f84f4a
* **excel:** corriger description de l'exercice excel-ex-137 13eefb6
* **excel:** corriger description de l'exercice excel-ex-138 c7fffd8
* **excel:** corriger description de l'exercice excel-ex-139 e8766c5
* **excel:** corriger description de l'exercice excel-ex-140 b8c7eb0
* **excel:** corriger description de l'exercice excel-ex-142 4976888
* **excel:** corriger description de l'exercice excel-ex-143 f396f11
* **excel:** corriger description de l'exercice excel-ex-144 f56cf14
* **excel:** corriger description de l'exercice excel-ex-145 4153636
* **excel:** corriger description de l'exercice excel-ex-147 056a766
* **excel:** corriger description de l'exercice excel-ex-148 904d829
* **excel:** corriger description de l'exercice excel-ex-149 ca3cde7
* **excel:** corriger description de l'exercice excel-ex-150 1fd200e
* **excel:** corriger description de l'exercice excel-ex-151 032061d
* **excel:** corriger description de l'exercice excel-ex-152 9a82ba3
* **excel:** corriger description de l'exercice excel-ex-155 488ec3e
* **excel:** corriger description de l'exercice excel-ex-172 ed39434
* **excel:** corriger description de l'exercice excel-ex-173 1c03ac8
* **excel:** corriger description de l'exercice excel-ex-174 e2a000b
* **excel:** corriger description de l'exercice excel-ex-183 13db86b
* **excel:** corriger description de l'exercice excel-ex-188 cd4bfd8
* **excel:** corriger description de l'exercice excel-ex-189 0fd4967
* **excel:** corriger description de l'exercice excel-ex-190 b49f7cc
* **excel:** corriger description de l'exercice excel-ex-195 b6dc2fe
* **excel:** corriger description de l'exercice excel-ex-209 e0f87cd
* **excel:** corriger description de l'exercice excel-ex-221 7f5ecff
* **excel:** corriger description de l'exercice excel-ex-222 d1039a6
* **excel:** corriger description de l'exercice excel-ex-223 b4a1925
* **excel:** corriger description de l'exercice excel-ex-224 dcf3bd9
* **excel:** corriger description de l'exercice excel-ex-225 99776ee
* **excel:** corriger description de l'exercice excel-ex-227 70efac3
* **excel:** corriger description de l'exercice excel-ex-228 780062b
* **excel:** corriger description de l'exercice excel-ex-229 5a46ead
* **excel:** corriger description de l'exercice excel-ex-230 c341cbe
* **excel:** corriger description de l'exercice excel-ex-231 342b185
* **excel:** corriger description de l'exercice excel-ex-232 96e57e9
* **excel:** corriger description de l'exercice excel-ex-233 f5ebdd9
* **excel:** corriger description de l'exercice excel-ex-234 99cda5f
* **excel:** corriger description de l'exercice excel-ex-235 7a75603
* **excel:** corriger description de l'exercice excel-ex-236 f4bc0cd
* **excel:** corriger description et images énoncé et résultat de l'exercice excel-ex-122 2d3b2e2
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-046 f0869be
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-073 80d2a8a
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-079 5956c71
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-121 06ce129
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-158 3188045
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-159 1f6d39f
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-180 fe462c8
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-181 6a58561
* **excel:** corriger les fichiers et étapes des exercices insertion de cellules et sélection non contiguë 62b09bd
* **excel:** corriger titre et description de l'exercice excel-ex-023 aad370f
* **excel:** corriger titre et description de l'exercice excel-ex-055 75efc96
* **excel:** corriger titre et description de l'exercice excel-ex-056 cf880b1
* **excel:** corriger titre et description de l'exercice excel-ex-095 48118ae
* **excel:** corriger titre et description de l'exercice excel-ex-098 1adf9aa
* **excel:** corriger titre et description de l'exercice excel-ex-100 0c5b1b5
* **excel:** corriger titre et description de l'exercice excel-ex-101 e659369
* **excel:** corriger titre et description de l'exercice excel-ex-103 bd52409
* **excel:** corriger titre et description de l'exercice excel-ex-104 4f67e76
* **excel:** corriger titre et description de l'exercice excel-ex-105 7dc9854
* **excel:** corriger titre et description de l'exercice excel-ex-106 953530a
* **excel:** corriger titre et description de l'exercice excel-ex-107 6dd90be
* **excel:** corriger titre et description de l'exercice excel-ex-108 a2540d6
* **excel:** corriger titre et description de l'exercice excel-ex-109 a87813a
* **excel:** corriger titre et description de l'exercice excel-ex-110 8bcd7db
* **excel:** corriger titre et description de l'exercice excel-ex-111 62351c6
* **excel:** corriger titre et description de l'exercice excel-ex-112 732930a
* **excel:** corriger titre et description de l'exercice excel-ex-113 ae25461
* **excel:** corriger titre et description de l'exercice excel-ex-114 a22ab7c
* **excel:** corriger titre et description de l'exercice excel-ex-115 f5d0406
* **excel:** corriger titre et description de l'exercice excel-ex-116 44c23b0
* **excel:** corriger titre et description de l'exercice excel-ex-120 1655b1b
* **excel:** corriger titre et description de l'exercice excel-ex-124 93596e1
* **excel:** corriger titre et description de l'exercice excel-ex-125 4f122fc
* **excel:** corriger titre et description de l'exercice excel-ex-141 eaecc66
* **excel:** corriger titre et description de l'exercice excel-ex-146 364f0f5
* **excel:** corriger titre et description de l'exercice excel-ex-156 c474c74
* **excel:** corriger titre et description de l'exercice excel-ex-161 c92a35b
* **excel:** corriger titre et description de l'exercice excel-ex-162 99f2e7c
* **excel:** corriger titre et description de l'exercice excel-ex-171 2dd3c79
* **excel:** corriger titre et description de l'exercice excel-ex-175 a98be06
* **excel:** corriger titre et description de l'exercice excel-ex-184 37608d8
* **excel:** corriger titre et description de l'exercice excel-ex-185 2d45b45
* **excel:** corriger titre et description de l'exercice excel-ex-186 0bd670d
* **excel:** corriger titre et description de l'exercice excel-ex-187 7c608a8
* **excel:** corriger titre et description de l'exercice excel-ex-200 302ef39
* **excel:** corriger titre et description de l'exercice excel-ex-201 6caa5ba
* **excel:** corriger titre et description de l'exercice excel-ex-202 c2f4db8
* **excel:** corriger titre et description de l'exercice excel-ex-203 98c7c92
* **excel:** corriger titre et description de l'exercice excel-ex-204 333eb7a
* **excel:** corriger titre et description de l'exercice excel-ex-205 ca7a21b
* **excel:** corriger titre et description de l'exercice excel-ex-206 91c3dfd
* **excel:** corriger titre et description de l'exercice excel-ex-207 b71d809
* **excel:** corriger titre et description de l'exercice excel-ex-208 bfddf70
* **excel:** corriger titre et description de l'exercice excel-ex-210 66d904e
* **excel:** corriger titre et description de l'exercice excel-ex-211 2f52ed7
* **excel:** corriger titre et description de l'exercice excel-ex-214 5f401c4
* **excel:** corriger titre et description de l'exercice excel-ex-216 56df216
* **excel:** corriger titre et description de l'exercice excel-ex-217 3413c11
* **excel:** corriger titre et description de l'exercice excel-ex-220 12c8efb
* **excel:** corriger titre et description de l'exercice excel-ex-226 d757ef8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-096 b62e769
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-099 56cc1e0
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-157 8a59230
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-160 bcd33f2
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-176 54f8715
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-177 f3617f6
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-178 3fcf9e9
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-179 b1899dd
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-182 72472bb
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-212 cdf8b03
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-213 44c8bf8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-215 4c6a567
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-218 89f9ba4
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-219 ff2d044
* **excel:** réécrire d'après la source les instructions génériques de 35 exercices et corriger 4 fichiers liés 2dc97ee
* **excel:** relier chaque série de saisie à son image avec des onglets ad05de9
* **excel:** relier l'étape bouton formulaire à sa fiche d'aide 477ef5d
* **excel:** reorganiser les etapes de l'exercice excel-ex-161 b3d1d7a
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie du tableau simple f8e4a04
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie et mise en couleur 2fb66e4
* **excel:** retirer les fichiers inadaptés et détailler les étapes des exercices de mise en forme 172b1db
* **excel:** retirer les fichiers inadaptés et réécrire les étapes des exercices de sélection 0871cd6
* **exercices:** masque « Activer la modification » sans fichier Office b8369ae
* **exercises:** apply coherence revision for Excel and PowerPoint ece0a7b
* **exercises:** interpret enonces without forcing downloads 175b928
* **exercises:** restore missing download assets for ex-043 ex-098 ex-115 and excel-ex-169 840f366
* **exercises:** restore missing expected visuals and add integrity tests d910948
* **feedback:** accents, cas du fichier existant et options côte à côte avec icônes 88d24f1
* **feedback:** consignes d'enregistrement pas à pas pour débutants e374797
* **powerpoint:** aligner assets et consignes sur les sources clic-formation 53003aa
* **powerpoint:** démarrer ex-001 sur PPT vierge sans fichier de travail 74f729d
* **powerpoint:** icone parasite retiree du point de depart de l'exercice 5 84536e6
* **ui:** afficher les titres d'étape sur une seule ligne 3c1130b
* **ui:** appliquer la typographie française autour des deux-points 6eacbe4
* **ui:** appliquer les couleurs du module Excel et PowerPoint sur la page exercice a7ec98f
* **ui:** styles des etapes du rappel de sauvegarde dans Excel et PowerPoint d856b23
* **ui:** une seule dominante de couleur par module sur la page exercice 4048cfe, closes #C43E1
* **viewer:** ameliorer bouton Dezoomer et retablir le pan a la main 155b4c8
* **viewer:** legende au-dessus, bouton Dezoomer et libelles de telechargement edcd708
* **word:** afficher les onglets de variantes d'exercice 1125955
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-053 7a1e55e
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-145 bf329ca
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-146 41283c9
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-150 c75b58c
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-203 4abfbc8
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-205 499fd75
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-211 16b6b42
* **word:** aligner le libellé de niveau sur le niveau de chaque exercice f91d5c1
* **word:** corriger description de l'exercice ex-212 ce8e4f8
* **word:** corriger description de l'exercice ex-213 8a2ca2e
* **word:** corriger images énoncé et résultat de l'exercice ex-040 7e282bd
* **word:** corriger images énoncé et résultat de l'exercice ex-096 6a28440
* **word:** corriger images énoncé et résultat de l'exercice ex-131 bf5dcd3
* **word:** corriger images énoncé et résultat de l'exercice ex-153 fd89808
* **word:** corriger images énoncé et résultat de l'exercice ex-154 19526fa
* **word:** corriger images énoncé et résultat de l'exercice ex-155 77993d3
* **word:** corriger images énoncé et résultat de l'exercice ex-156 055118f
* **word:** corriger images énoncé et résultat de l'exercice ex-157 d09f364
* **word:** corriger images énoncé et résultat de l'exercice ex-160 293068d
* **word:** corriger images énoncé et résultat de l'exercice ex-163 102bb68
* **word:** corriger images énoncé et résultat de l'exercice ex-165 fbc179a
* **word:** corriger images énoncé et résultat de l'exercice ex-166 7e05595
* **word:** corriger images énoncé et résultat de l'exercice ex-168 fa0d2f2
* **word:** corriger les fichiers et les étapes des exercices ex-048 et ex-065 b067d2e
* **word:** corriger titre et description de l'exercice ex-193 06ac4d6
* **word:** détaille les étapes de l'exercice Gérer les documents 1 0f48363
* **word:** reconstituer les consignes tronquées de 38 exercices et réécrire leurs critères en compétences 2c1881e
* **word:** réécrire d'après la source les instructions génériques de 27 exercices 3988995
* **word:** réécrire les étapes et critères de l'exercice mise en forme d'un courrier 3526185
* **word:** remettre dans les étapes les consignes rangées dans les critères de 47 exercices et réécrire les critères en compétences 15137df
* **word:** séparer consignes et critères de réussite de l'exercice raccourci clavier bd046a6
* **word:** séparer consignes et critères de réussite des exercices aligner du texte et paragraphes 160ef84

## [1.47.0](///compare/v0.1.27...v1.47.0) (2026-11-04)


### Features

* **assets:** servir les telechargements depuis GitHub Pages 211612e
* **core:** refondre l'accueil module avec une carte unique et un fil « vous êtes ici » 77b0cb6
* **core:** simplifier le changement d'utilisateur avec un choix par carte 8f0fe71
* **core:** vérifier l'identité chaque jour et simplifier la navigation 8be8b69
* **pages:** ajouter l'apercu local du site sous /Ateliers-Bureautique 4973495
* **releases:** vue utilisateur compacte et alias do rel cdda5ee
* **ui:** ajouter les fiches d'aide « Détails » sur les étapes d'exercice b80b46b


### Bug Fixes

* **assets:** disambiguate controles formulaire download names 8f0b9c6
* **assets:** remap Google Drive download links 59a1209
* **core:** afficher l'accueil du module au changement de module bbd48ac
* **core:** agrandir le texte du bouton Continuer de l'accueil 2e01a69
* **core:** ouvrir les liens internes même quand l'accès au dossier est à réautoriser 0e6d289
* **excel:** aligner le libellé de niveau sur le niveau de chaque exercice 360483f
* **excel:** clarifier l'exercice formulaire de saisie et retirer l'annexe inadaptée 7420314
* **excel:** clarifier les étapes et critères des exercices de mise en forme 3 à 6 ad874bf
* **excel:** corriger description de l'exercice excel-ex-001 50fe77f
* **excel:** corriger description de l'exercice excel-ex-002 3c828d9
* **excel:** corriger description de l'exercice excel-ex-003 92c242f
* **excel:** corriger description de l'exercice excel-ex-004 2e6f7c8
* **excel:** corriger description de l'exercice excel-ex-005 872f553
* **excel:** corriger description de l'exercice excel-ex-018 b5bb6b5
* **excel:** corriger description de l'exercice excel-ex-020 40b1c16
* **excel:** corriger description de l'exercice excel-ex-021 93b482b
* **excel:** corriger description de l'exercice excel-ex-022 ed75433
* **excel:** corriger description de l'exercice excel-ex-024 72b57e0
* **excel:** corriger description de l'exercice excel-ex-025 4738586
* **excel:** corriger description de l'exercice excel-ex-026 e8ad145
* **excel:** corriger description de l'exercice excel-ex-027 7f3e9b9
* **excel:** corriger description de l'exercice excel-ex-028 7ec2909
* **excel:** corriger description de l'exercice excel-ex-036 98e5ece
* **excel:** corriger description de l'exercice excel-ex-037 b8ca700
* **excel:** corriger description de l'exercice excel-ex-038 0a80c43
* **excel:** corriger description de l'exercice excel-ex-089 0ed205d
* **excel:** corriger description de l'exercice excel-ex-090 503fc49
* **excel:** corriger description de l'exercice excel-ex-091 88721a2
* **excel:** corriger description de l'exercice excel-ex-092 3838dea
* **excel:** corriger description de l'exercice excel-ex-093 fbeb0a9
* **excel:** corriger description de l'exercice excel-ex-094 99f43bf
* **excel:** corriger description de l'exercice excel-ex-102 623d026
* **excel:** corriger description de l'exercice excel-ex-117 97a4b5c
* **excel:** corriger description de l'exercice excel-ex-118 c33c81c
* **excel:** corriger description de l'exercice excel-ex-119 d1f1614
* **excel:** corriger description de l'exercice excel-ex-135 e9b49ac
* **excel:** corriger description de l'exercice excel-ex-136 7f84f4a
* **excel:** corriger description de l'exercice excel-ex-137 13eefb6
* **excel:** corriger description de l'exercice excel-ex-138 c7fffd8
* **excel:** corriger description de l'exercice excel-ex-139 e8766c5
* **excel:** corriger description de l'exercice excel-ex-140 b8c7eb0
* **excel:** corriger description de l'exercice excel-ex-142 4976888
* **excel:** corriger description de l'exercice excel-ex-143 f396f11
* **excel:** corriger description de l'exercice excel-ex-144 f56cf14
* **excel:** corriger description de l'exercice excel-ex-145 4153636
* **excel:** corriger description de l'exercice excel-ex-147 056a766
* **excel:** corriger description de l'exercice excel-ex-148 904d829
* **excel:** corriger description de l'exercice excel-ex-149 ca3cde7
* **excel:** corriger description de l'exercice excel-ex-150 1fd200e
* **excel:** corriger description de l'exercice excel-ex-151 032061d
* **excel:** corriger description de l'exercice excel-ex-152 9a82ba3
* **excel:** corriger description de l'exercice excel-ex-155 488ec3e
* **excel:** corriger description de l'exercice excel-ex-172 ed39434
* **excel:** corriger description de l'exercice excel-ex-173 1c03ac8
* **excel:** corriger description de l'exercice excel-ex-174 e2a000b
* **excel:** corriger description de l'exercice excel-ex-183 13db86b
* **excel:** corriger description de l'exercice excel-ex-188 cd4bfd8
* **excel:** corriger description de l'exercice excel-ex-189 0fd4967
* **excel:** corriger description de l'exercice excel-ex-190 b49f7cc
* **excel:** corriger description de l'exercice excel-ex-195 b6dc2fe
* **excel:** corriger description de l'exercice excel-ex-209 e0f87cd
* **excel:** corriger description de l'exercice excel-ex-221 7f5ecff
* **excel:** corriger description de l'exercice excel-ex-222 d1039a6
* **excel:** corriger description de l'exercice excel-ex-223 b4a1925
* **excel:** corriger description de l'exercice excel-ex-224 dcf3bd9
* **excel:** corriger description de l'exercice excel-ex-225 99776ee
* **excel:** corriger description de l'exercice excel-ex-227 70efac3
* **excel:** corriger description de l'exercice excel-ex-228 780062b
* **excel:** corriger description de l'exercice excel-ex-229 5a46ead
* **excel:** corriger description de l'exercice excel-ex-230 c341cbe
* **excel:** corriger description de l'exercice excel-ex-231 342b185
* **excel:** corriger description de l'exercice excel-ex-232 96e57e9
* **excel:** corriger description de l'exercice excel-ex-233 f5ebdd9
* **excel:** corriger description de l'exercice excel-ex-234 99cda5f
* **excel:** corriger description de l'exercice excel-ex-235 7a75603
* **excel:** corriger description de l'exercice excel-ex-236 f4bc0cd
* **excel:** corriger description et images énoncé et résultat de l'exercice excel-ex-122 2d3b2e2
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-046 f0869be
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-073 80d2a8a
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-079 5956c71
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-121 06ce129
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-158 3188045
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-159 1f6d39f
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-180 fe462c8
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-181 6a58561
* **excel:** corriger les fichiers et étapes des exercices insertion de cellules et sélection non contiguë 62b09bd
* **excel:** corriger titre et description de l'exercice excel-ex-023 aad370f
* **excel:** corriger titre et description de l'exercice excel-ex-055 75efc96
* **excel:** corriger titre et description de l'exercice excel-ex-056 cf880b1
* **excel:** corriger titre et description de l'exercice excel-ex-095 48118ae
* **excel:** corriger titre et description de l'exercice excel-ex-098 1adf9aa
* **excel:** corriger titre et description de l'exercice excel-ex-100 0c5b1b5
* **excel:** corriger titre et description de l'exercice excel-ex-101 e659369
* **excel:** corriger titre et description de l'exercice excel-ex-103 bd52409
* **excel:** corriger titre et description de l'exercice excel-ex-104 4f67e76
* **excel:** corriger titre et description de l'exercice excel-ex-105 7dc9854
* **excel:** corriger titre et description de l'exercice excel-ex-106 953530a
* **excel:** corriger titre et description de l'exercice excel-ex-107 6dd90be
* **excel:** corriger titre et description de l'exercice excel-ex-108 a2540d6
* **excel:** corriger titre et description de l'exercice excel-ex-109 a87813a
* **excel:** corriger titre et description de l'exercice excel-ex-110 8bcd7db
* **excel:** corriger titre et description de l'exercice excel-ex-111 62351c6
* **excel:** corriger titre et description de l'exercice excel-ex-112 732930a
* **excel:** corriger titre et description de l'exercice excel-ex-113 ae25461
* **excel:** corriger titre et description de l'exercice excel-ex-114 a22ab7c
* **excel:** corriger titre et description de l'exercice excel-ex-115 f5d0406
* **excel:** corriger titre et description de l'exercice excel-ex-116 44c23b0
* **excel:** corriger titre et description de l'exercice excel-ex-120 1655b1b
* **excel:** corriger titre et description de l'exercice excel-ex-124 93596e1
* **excel:** corriger titre et description de l'exercice excel-ex-125 4f122fc
* **excel:** corriger titre et description de l'exercice excel-ex-141 eaecc66
* **excel:** corriger titre et description de l'exercice excel-ex-146 364f0f5
* **excel:** corriger titre et description de l'exercice excel-ex-156 c474c74
* **excel:** corriger titre et description de l'exercice excel-ex-161 c92a35b
* **excel:** corriger titre et description de l'exercice excel-ex-162 99f2e7c
* **excel:** corriger titre et description de l'exercice excel-ex-171 2dd3c79
* **excel:** corriger titre et description de l'exercice excel-ex-175 a98be06
* **excel:** corriger titre et description de l'exercice excel-ex-184 37608d8
* **excel:** corriger titre et description de l'exercice excel-ex-185 2d45b45
* **excel:** corriger titre et description de l'exercice excel-ex-186 0bd670d
* **excel:** corriger titre et description de l'exercice excel-ex-187 7c608a8
* **excel:** corriger titre et description de l'exercice excel-ex-200 302ef39
* **excel:** corriger titre et description de l'exercice excel-ex-201 6caa5ba
* **excel:** corriger titre et description de l'exercice excel-ex-202 c2f4db8
* **excel:** corriger titre et description de l'exercice excel-ex-203 98c7c92
* **excel:** corriger titre et description de l'exercice excel-ex-204 333eb7a
* **excel:** corriger titre et description de l'exercice excel-ex-205 ca7a21b
* **excel:** corriger titre et description de l'exercice excel-ex-206 91c3dfd
* **excel:** corriger titre et description de l'exercice excel-ex-207 b71d809
* **excel:** corriger titre et description de l'exercice excel-ex-208 bfddf70
* **excel:** corriger titre et description de l'exercice excel-ex-210 66d904e
* **excel:** corriger titre et description de l'exercice excel-ex-211 2f52ed7
* **excel:** corriger titre et description de l'exercice excel-ex-214 5f401c4
* **excel:** corriger titre et description de l'exercice excel-ex-216 56df216
* **excel:** corriger titre et description de l'exercice excel-ex-217 3413c11
* **excel:** corriger titre et description de l'exercice excel-ex-220 12c8efb
* **excel:** corriger titre et description de l'exercice excel-ex-226 d757ef8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-096 b62e769
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-099 56cc1e0
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-157 8a59230
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-160 bcd33f2
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-176 54f8715
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-177 f3617f6
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-178 3fcf9e9
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-179 b1899dd
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-182 72472bb
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-212 cdf8b03
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-213 44c8bf8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-215 4c6a567
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-218 89f9ba4
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-219 ff2d044
* **excel:** réécrire d'après la source les instructions génériques de 35 exercices et corriger 4 fichiers liés 2dc97ee
* **excel:** relier chaque série de saisie à son image avec des onglets ad05de9
* **excel:** relier l'étape bouton formulaire à sa fiche d'aide 477ef5d
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie du tableau simple f8e4a04
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie et mise en couleur 2fb66e4
* **excel:** retirer les fichiers inadaptés et détailler les étapes des exercices de mise en forme 172b1db
* **excel:** retirer les fichiers inadaptés et réécrire les étapes des exercices de sélection 0871cd6
* **exercises:** apply coherence revision for Excel and PowerPoint ece0a7b
* **exercises:** interpret enonces without forcing downloads 175b928
* **exercises:** restore missing download assets for ex-043 ex-098 ex-115 and excel-ex-169 840f366
* **exercises:** restore missing expected visuals and add integrity tests d910948
* **feedback:** accents, cas du fichier existant et options côte à côte avec icônes 88d24f1
* **feedback:** consignes d'enregistrement pas à pas pour débutants e374797
* **powerpoint:** aligner assets et consignes sur les sources clic-formation 53003aa
* **powerpoint:** démarrer ex-001 sur PPT vierge sans fichier de travail 74f729d
* **ui:** afficher les titres d'étape sur une seule ligne 3c1130b
* **ui:** appliquer la typographie française autour des deux-points 6eacbe4
* **ui:** appliquer les couleurs du module Excel et PowerPoint sur la page exercice a7ec98f
* **ui:** une seule dominante de couleur par module sur la page exercice 4048cfe, closes #C43E1
* **viewer:** ameliorer bouton Dezoomer et retablir le pan a la main 155b4c8
* **viewer:** legende au-dessus, bouton Dezoomer et libelles de telechargement edcd708
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-053 7a1e55e
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-145 bf329ca
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-146 41283c9
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-150 c75b58c
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-203 4abfbc8
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-205 499fd75
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-211 16b6b42
* **word:** aligner le libellé de niveau sur le niveau de chaque exercice f91d5c1
* **word:** corriger description de l'exercice ex-212 ce8e4f8
* **word:** corriger description de l'exercice ex-213 8a2ca2e
* **word:** corriger images énoncé et résultat de l'exercice ex-040 7e282bd
* **word:** corriger images énoncé et résultat de l'exercice ex-096 6a28440
* **word:** corriger images énoncé et résultat de l'exercice ex-131 bf5dcd3
* **word:** corriger images énoncé et résultat de l'exercice ex-153 fd89808
* **word:** corriger images énoncé et résultat de l'exercice ex-154 19526fa
* **word:** corriger images énoncé et résultat de l'exercice ex-155 77993d3
* **word:** corriger images énoncé et résultat de l'exercice ex-156 055118f
* **word:** corriger images énoncé et résultat de l'exercice ex-157 d09f364
* **word:** corriger images énoncé et résultat de l'exercice ex-160 293068d
* **word:** corriger images énoncé et résultat de l'exercice ex-163 102bb68
* **word:** corriger images énoncé et résultat de l'exercice ex-165 fbc179a
* **word:** corriger images énoncé et résultat de l'exercice ex-166 7e05595
* **word:** corriger images énoncé et résultat de l'exercice ex-168 fa0d2f2
* **word:** corriger les fichiers et les étapes des exercices ex-048 et ex-065 b067d2e
* **word:** corriger titre et description de l'exercice ex-193 06ac4d6
* **word:** détaille les étapes de l'exercice Gérer les documents 1 0f48363
* **word:** reconstituer les consignes tronquées de 38 exercices et réécrire leurs critères en compétences 2c1881e
* **word:** réécrire d'après la source les instructions génériques de 27 exercices 3988995
* **word:** réécrire les étapes et critères de l'exercice mise en forme d'un courrier 3526185
* **word:** remettre dans les étapes les consignes rangées dans les critères de 47 exercices et réécrire les critères en compétences 15137df
* **word:** séparer consignes et critères de réussite de l'exercice raccourci clavier bd046a6
* **word:** séparer consignes et critères de réussite des exercices aligner du texte et paragraphes 160ef84

## [1.46.0](///compare/v0.1.27...v1.46.0) (2026-11-03)


### Features

* **assets:** servir les telechargements depuis GitHub Pages 211612e
* **core:** refondre l'accueil module avec une carte unique et un fil « vous êtes ici » 77b0cb6
* **core:** simplifier le changement d'utilisateur avec un choix par carte 8f0fe71
* **core:** vérifier l'identité chaque jour et simplifier la navigation 8be8b69
* **pages:** ajouter l'apercu local du site sous /Ateliers-Bureautique 4973495
* **releases:** vue utilisateur compacte et alias do rel cdda5ee
* **ui:** ajouter les fiches d'aide « Détails » sur les étapes d'exercice b80b46b


### Bug Fixes

* **assets:** disambiguate controles formulaire download names 8f0b9c6
* **assets:** remap Google Drive download links 59a1209
* **core:** afficher l'accueil du module au changement de module bbd48ac
* **core:** agrandir le texte du bouton Continuer de l'accueil 2e01a69
* **core:** ouvrir les liens internes même quand l'accès au dossier est à réautoriser 0e6d289
* **excel:** aligner le libellé de niveau sur le niveau de chaque exercice 360483f
* **excel:** clarifier l'exercice formulaire de saisie et retirer l'annexe inadaptée 7420314
* **excel:** clarifier les étapes et critères des exercices de mise en forme 3 à 6 ad874bf
* **excel:** corriger description de l'exercice excel-ex-001 50fe77f
* **excel:** corriger description de l'exercice excel-ex-002 3c828d9
* **excel:** corriger description de l'exercice excel-ex-003 92c242f
* **excel:** corriger description de l'exercice excel-ex-004 2e6f7c8
* **excel:** corriger description de l'exercice excel-ex-005 872f553
* **excel:** corriger description de l'exercice excel-ex-018 b5bb6b5
* **excel:** corriger description de l'exercice excel-ex-020 40b1c16
* **excel:** corriger description de l'exercice excel-ex-021 93b482b
* **excel:** corriger description de l'exercice excel-ex-022 ed75433
* **excel:** corriger description de l'exercice excel-ex-024 72b57e0
* **excel:** corriger description de l'exercice excel-ex-025 4738586
* **excel:** corriger description de l'exercice excel-ex-026 e8ad145
* **excel:** corriger description de l'exercice excel-ex-027 7f3e9b9
* **excel:** corriger description de l'exercice excel-ex-028 7ec2909
* **excel:** corriger description de l'exercice excel-ex-036 98e5ece
* **excel:** corriger description de l'exercice excel-ex-037 b8ca700
* **excel:** corriger description de l'exercice excel-ex-038 0a80c43
* **excel:** corriger description de l'exercice excel-ex-089 0ed205d
* **excel:** corriger description de l'exercice excel-ex-090 503fc49
* **excel:** corriger description de l'exercice excel-ex-091 88721a2
* **excel:** corriger description de l'exercice excel-ex-092 3838dea
* **excel:** corriger description de l'exercice excel-ex-093 fbeb0a9
* **excel:** corriger description de l'exercice excel-ex-094 99f43bf
* **excel:** corriger description de l'exercice excel-ex-102 623d026
* **excel:** corriger description de l'exercice excel-ex-117 97a4b5c
* **excel:** corriger description de l'exercice excel-ex-118 c33c81c
* **excel:** corriger description de l'exercice excel-ex-119 d1f1614
* **excel:** corriger description de l'exercice excel-ex-135 e9b49ac
* **excel:** corriger description de l'exercice excel-ex-136 7f84f4a
* **excel:** corriger description de l'exercice excel-ex-137 13eefb6
* **excel:** corriger description de l'exercice excel-ex-138 c7fffd8
* **excel:** corriger description de l'exercice excel-ex-139 e8766c5
* **excel:** corriger description de l'exercice excel-ex-140 b8c7eb0
* **excel:** corriger description de l'exercice excel-ex-142 4976888
* **excel:** corriger description de l'exercice excel-ex-143 f396f11
* **excel:** corriger description de l'exercice excel-ex-144 f56cf14
* **excel:** corriger description de l'exercice excel-ex-145 4153636
* **excel:** corriger description de l'exercice excel-ex-147 056a766
* **excel:** corriger description de l'exercice excel-ex-148 904d829
* **excel:** corriger description de l'exercice excel-ex-149 ca3cde7
* **excel:** corriger description de l'exercice excel-ex-150 1fd200e
* **excel:** corriger description de l'exercice excel-ex-151 032061d
* **excel:** corriger description de l'exercice excel-ex-152 9a82ba3
* **excel:** corriger description de l'exercice excel-ex-155 488ec3e
* **excel:** corriger description de l'exercice excel-ex-172 ed39434
* **excel:** corriger description de l'exercice excel-ex-173 1c03ac8
* **excel:** corriger description de l'exercice excel-ex-174 e2a000b
* **excel:** corriger description de l'exercice excel-ex-183 13db86b
* **excel:** corriger description de l'exercice excel-ex-188 cd4bfd8
* **excel:** corriger description de l'exercice excel-ex-189 0fd4967
* **excel:** corriger description de l'exercice excel-ex-190 b49f7cc
* **excel:** corriger description de l'exercice excel-ex-195 b6dc2fe
* **excel:** corriger description de l'exercice excel-ex-209 e0f87cd
* **excel:** corriger description de l'exercice excel-ex-221 7f5ecff
* **excel:** corriger description de l'exercice excel-ex-222 d1039a6
* **excel:** corriger description de l'exercice excel-ex-223 b4a1925
* **excel:** corriger description de l'exercice excel-ex-224 dcf3bd9
* **excel:** corriger description de l'exercice excel-ex-225 99776ee
* **excel:** corriger description de l'exercice excel-ex-227 70efac3
* **excel:** corriger description de l'exercice excel-ex-228 780062b
* **excel:** corriger description de l'exercice excel-ex-229 5a46ead
* **excel:** corriger description de l'exercice excel-ex-230 c341cbe
* **excel:** corriger description de l'exercice excel-ex-231 342b185
* **excel:** corriger description de l'exercice excel-ex-232 96e57e9
* **excel:** corriger description de l'exercice excel-ex-233 f5ebdd9
* **excel:** corriger description de l'exercice excel-ex-234 99cda5f
* **excel:** corriger description de l'exercice excel-ex-235 7a75603
* **excel:** corriger description de l'exercice excel-ex-236 f4bc0cd
* **excel:** corriger description et images énoncé et résultat de l'exercice excel-ex-122 2d3b2e2
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-046 f0869be
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-073 80d2a8a
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-079 5956c71
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-121 06ce129
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-158 3188045
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-159 1f6d39f
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-180 fe462c8
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-181 6a58561
* **excel:** corriger les fichiers et étapes des exercices insertion de cellules et sélection non contiguë 62b09bd
* **excel:** corriger titre et description de l'exercice excel-ex-023 aad370f
* **excel:** corriger titre et description de l'exercice excel-ex-055 75efc96
* **excel:** corriger titre et description de l'exercice excel-ex-056 cf880b1
* **excel:** corriger titre et description de l'exercice excel-ex-095 48118ae
* **excel:** corriger titre et description de l'exercice excel-ex-098 1adf9aa
* **excel:** corriger titre et description de l'exercice excel-ex-100 0c5b1b5
* **excel:** corriger titre et description de l'exercice excel-ex-101 e659369
* **excel:** corriger titre et description de l'exercice excel-ex-103 bd52409
* **excel:** corriger titre et description de l'exercice excel-ex-104 4f67e76
* **excel:** corriger titre et description de l'exercice excel-ex-105 7dc9854
* **excel:** corriger titre et description de l'exercice excel-ex-106 953530a
* **excel:** corriger titre et description de l'exercice excel-ex-107 6dd90be
* **excel:** corriger titre et description de l'exercice excel-ex-108 a2540d6
* **excel:** corriger titre et description de l'exercice excel-ex-109 a87813a
* **excel:** corriger titre et description de l'exercice excel-ex-110 8bcd7db
* **excel:** corriger titre et description de l'exercice excel-ex-111 62351c6
* **excel:** corriger titre et description de l'exercice excel-ex-112 732930a
* **excel:** corriger titre et description de l'exercice excel-ex-113 ae25461
* **excel:** corriger titre et description de l'exercice excel-ex-114 a22ab7c
* **excel:** corriger titre et description de l'exercice excel-ex-115 f5d0406
* **excel:** corriger titre et description de l'exercice excel-ex-116 44c23b0
* **excel:** corriger titre et description de l'exercice excel-ex-120 1655b1b
* **excel:** corriger titre et description de l'exercice excel-ex-124 93596e1
* **excel:** corriger titre et description de l'exercice excel-ex-125 4f122fc
* **excel:** corriger titre et description de l'exercice excel-ex-141 eaecc66
* **excel:** corriger titre et description de l'exercice excel-ex-146 364f0f5
* **excel:** corriger titre et description de l'exercice excel-ex-156 c474c74
* **excel:** corriger titre et description de l'exercice excel-ex-161 c92a35b
* **excel:** corriger titre et description de l'exercice excel-ex-162 99f2e7c
* **excel:** corriger titre et description de l'exercice excel-ex-171 2dd3c79
* **excel:** corriger titre et description de l'exercice excel-ex-175 a98be06
* **excel:** corriger titre et description de l'exercice excel-ex-184 37608d8
* **excel:** corriger titre et description de l'exercice excel-ex-185 2d45b45
* **excel:** corriger titre et description de l'exercice excel-ex-186 0bd670d
* **excel:** corriger titre et description de l'exercice excel-ex-187 7c608a8
* **excel:** corriger titre et description de l'exercice excel-ex-200 302ef39
* **excel:** corriger titre et description de l'exercice excel-ex-201 6caa5ba
* **excel:** corriger titre et description de l'exercice excel-ex-202 c2f4db8
* **excel:** corriger titre et description de l'exercice excel-ex-203 98c7c92
* **excel:** corriger titre et description de l'exercice excel-ex-204 333eb7a
* **excel:** corriger titre et description de l'exercice excel-ex-205 ca7a21b
* **excel:** corriger titre et description de l'exercice excel-ex-206 91c3dfd
* **excel:** corriger titre et description de l'exercice excel-ex-207 b71d809
* **excel:** corriger titre et description de l'exercice excel-ex-208 bfddf70
* **excel:** corriger titre et description de l'exercice excel-ex-210 66d904e
* **excel:** corriger titre et description de l'exercice excel-ex-211 2f52ed7
* **excel:** corriger titre et description de l'exercice excel-ex-214 5f401c4
* **excel:** corriger titre et description de l'exercice excel-ex-216 56df216
* **excel:** corriger titre et description de l'exercice excel-ex-217 3413c11
* **excel:** corriger titre et description de l'exercice excel-ex-220 12c8efb
* **excel:** corriger titre et description de l'exercice excel-ex-226 d757ef8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-096 b62e769
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-099 56cc1e0
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-157 8a59230
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-160 bcd33f2
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-176 54f8715
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-177 f3617f6
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-178 3fcf9e9
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-179 b1899dd
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-182 72472bb
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-212 cdf8b03
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-213 44c8bf8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-215 4c6a567
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-218 89f9ba4
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-219 ff2d044
* **excel:** réécrire d'après la source les instructions génériques de 35 exercices et corriger 4 fichiers liés 2dc97ee
* **excel:** relier chaque série de saisie à son image avec des onglets ad05de9
* **excel:** relier l'étape bouton formulaire à sa fiche d'aide 477ef5d
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie du tableau simple f8e4a04
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie et mise en couleur 2fb66e4
* **excel:** retirer les fichiers inadaptés et détailler les étapes des exercices de mise en forme 172b1db
* **excel:** retirer les fichiers inadaptés et réécrire les étapes des exercices de sélection 0871cd6
* **exercises:** apply coherence revision for Excel and PowerPoint ece0a7b
* **exercises:** interpret enonces without forcing downloads 175b928
* **exercises:** restore missing download assets for ex-043 ex-098 ex-115 and excel-ex-169 840f366
* **exercises:** restore missing expected visuals and add integrity tests d910948
* **feedback:** accents, cas du fichier existant et options côte à côte avec icônes 88d24f1
* **feedback:** consignes d'enregistrement pas à pas pour débutants e374797
* **powerpoint:** aligner assets et consignes sur les sources clic-formation 53003aa
* **powerpoint:** démarrer ex-001 sur PPT vierge sans fichier de travail 74f729d
* **ui:** afficher les titres d'étape sur une seule ligne 3c1130b
* **ui:** appliquer la typographie française autour des deux-points 6eacbe4
* **ui:** appliquer les couleurs du module Excel et PowerPoint sur la page exercice a7ec98f
* **ui:** une seule dominante de couleur par module sur la page exercice 4048cfe, closes #C43E1
* **viewer:** ameliorer bouton Dezoomer et retablir le pan a la main 155b4c8
* **viewer:** legende au-dessus, bouton Dezoomer et libelles de telechargement edcd708
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-053 7a1e55e
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-145 bf329ca
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-146 41283c9
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-150 c75b58c
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-203 4abfbc8
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-205 499fd75
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-211 16b6b42
* **word:** aligner le libellé de niveau sur le niveau de chaque exercice f91d5c1
* **word:** corriger description de l'exercice ex-212 ce8e4f8
* **word:** corriger description de l'exercice ex-213 8a2ca2e
* **word:** corriger images énoncé et résultat de l'exercice ex-040 7e282bd
* **word:** corriger images énoncé et résultat de l'exercice ex-096 6a28440
* **word:** corriger images énoncé et résultat de l'exercice ex-131 bf5dcd3
* **word:** corriger images énoncé et résultat de l'exercice ex-153 fd89808
* **word:** corriger images énoncé et résultat de l'exercice ex-154 19526fa
* **word:** corriger images énoncé et résultat de l'exercice ex-155 77993d3
* **word:** corriger images énoncé et résultat de l'exercice ex-156 055118f
* **word:** corriger images énoncé et résultat de l'exercice ex-157 d09f364
* **word:** corriger images énoncé et résultat de l'exercice ex-160 293068d
* **word:** corriger images énoncé et résultat de l'exercice ex-163 102bb68
* **word:** corriger images énoncé et résultat de l'exercice ex-165 fbc179a
* **word:** corriger images énoncé et résultat de l'exercice ex-166 7e05595
* **word:** corriger images énoncé et résultat de l'exercice ex-168 fa0d2f2
* **word:** corriger les fichiers et les étapes des exercices ex-048 et ex-065 b067d2e
* **word:** corriger titre et description de l'exercice ex-193 06ac4d6
* **word:** détaille les étapes de l'exercice Gérer les documents 1 0f48363
* **word:** reconstituer les consignes tronquées de 38 exercices et réécrire leurs critères en compétences 2c1881e
* **word:** réécrire d'après la source les instructions génériques de 27 exercices 3988995
* **word:** réécrire les étapes et critères de l'exercice mise en forme d'un courrier 3526185
* **word:** remettre dans les étapes les consignes rangées dans les critères de 47 exercices et réécrire les critères en compétences 15137df
* **word:** séparer consignes et critères de réussite de l'exercice raccourci clavier bd046a6
* **word:** séparer consignes et critères de réussite des exercices aligner du texte et paragraphes 160ef84

## [1.45.0](///compare/v0.1.27...v1.45.0) (2026-11-03)


### Features

* **assets:** servir les telechargements depuis GitHub Pages 211612e
* **core:** refondre l'accueil module avec une carte unique et un fil « vous êtes ici » 77b0cb6
* **core:** simplifier le changement d'utilisateur avec un choix par carte 8f0fe71
* **core:** vérifier l'identité chaque jour et simplifier la navigation 8be8b69
* **pages:** ajouter l'apercu local du site sous /Ateliers-Bureautique 4973495
* **releases:** vue utilisateur compacte et alias do rel cdda5ee
* **ui:** ajouter les fiches d'aide « Détails » sur les étapes d'exercice b80b46b


### Bug Fixes

* **assets:** disambiguate controles formulaire download names 8f0b9c6
* **assets:** remap Google Drive download links 59a1209
* **core:** afficher l'accueil du module au changement de module bbd48ac
* **core:** agrandir le texte du bouton Continuer de l'accueil 2e01a69
* **core:** ouvrir les liens internes même quand l'accès au dossier est à réautoriser 0e6d289
* **excel:** aligner le libellé de niveau sur le niveau de chaque exercice 360483f
* **excel:** clarifier l'exercice formulaire de saisie et retirer l'annexe inadaptée 7420314
* **excel:** clarifier les étapes et critères des exercices de mise en forme 3 à 6 ad874bf
* **excel:** corriger description de l'exercice excel-ex-001 50fe77f
* **excel:** corriger description de l'exercice excel-ex-002 3c828d9
* **excel:** corriger description de l'exercice excel-ex-003 92c242f
* **excel:** corriger description de l'exercice excel-ex-004 2e6f7c8
* **excel:** corriger description de l'exercice excel-ex-005 872f553
* **excel:** corriger description de l'exercice excel-ex-018 b5bb6b5
* **excel:** corriger description de l'exercice excel-ex-020 40b1c16
* **excel:** corriger description de l'exercice excel-ex-021 93b482b
* **excel:** corriger description de l'exercice excel-ex-022 ed75433
* **excel:** corriger description de l'exercice excel-ex-024 72b57e0
* **excel:** corriger description de l'exercice excel-ex-025 4738586
* **excel:** corriger description de l'exercice excel-ex-026 e8ad145
* **excel:** corriger description de l'exercice excel-ex-027 7f3e9b9
* **excel:** corriger description de l'exercice excel-ex-028 7ec2909
* **excel:** corriger description de l'exercice excel-ex-036 98e5ece
* **excel:** corriger description de l'exercice excel-ex-037 b8ca700
* **excel:** corriger description de l'exercice excel-ex-038 0a80c43
* **excel:** corriger description de l'exercice excel-ex-089 0ed205d
* **excel:** corriger description de l'exercice excel-ex-090 503fc49
* **excel:** corriger description de l'exercice excel-ex-091 88721a2
* **excel:** corriger description de l'exercice excel-ex-092 3838dea
* **excel:** corriger description de l'exercice excel-ex-093 fbeb0a9
* **excel:** corriger description de l'exercice excel-ex-094 99f43bf
* **excel:** corriger description de l'exercice excel-ex-102 623d026
* **excel:** corriger description de l'exercice excel-ex-117 97a4b5c
* **excel:** corriger description de l'exercice excel-ex-118 c33c81c
* **excel:** corriger description de l'exercice excel-ex-119 d1f1614
* **excel:** corriger description de l'exercice excel-ex-135 e9b49ac
* **excel:** corriger description de l'exercice excel-ex-136 7f84f4a
* **excel:** corriger description de l'exercice excel-ex-137 13eefb6
* **excel:** corriger description de l'exercice excel-ex-138 c7fffd8
* **excel:** corriger description de l'exercice excel-ex-139 e8766c5
* **excel:** corriger description de l'exercice excel-ex-140 b8c7eb0
* **excel:** corriger description de l'exercice excel-ex-142 4976888
* **excel:** corriger description de l'exercice excel-ex-143 f396f11
* **excel:** corriger description de l'exercice excel-ex-144 f56cf14
* **excel:** corriger description de l'exercice excel-ex-145 4153636
* **excel:** corriger description de l'exercice excel-ex-147 056a766
* **excel:** corriger description de l'exercice excel-ex-148 904d829
* **excel:** corriger description de l'exercice excel-ex-149 ca3cde7
* **excel:** corriger description de l'exercice excel-ex-150 1fd200e
* **excel:** corriger description de l'exercice excel-ex-151 032061d
* **excel:** corriger description de l'exercice excel-ex-152 9a82ba3
* **excel:** corriger description de l'exercice excel-ex-155 488ec3e
* **excel:** corriger description de l'exercice excel-ex-172 ed39434
* **excel:** corriger description de l'exercice excel-ex-173 1c03ac8
* **excel:** corriger description de l'exercice excel-ex-174 e2a000b
* **excel:** corriger description de l'exercice excel-ex-183 13db86b
* **excel:** corriger description de l'exercice excel-ex-188 cd4bfd8
* **excel:** corriger description de l'exercice excel-ex-189 0fd4967
* **excel:** corriger description de l'exercice excel-ex-190 b49f7cc
* **excel:** corriger description de l'exercice excel-ex-195 b6dc2fe
* **excel:** corriger description de l'exercice excel-ex-209 e0f87cd
* **excel:** corriger description de l'exercice excel-ex-221 7f5ecff
* **excel:** corriger description de l'exercice excel-ex-222 d1039a6
* **excel:** corriger description de l'exercice excel-ex-223 b4a1925
* **excel:** corriger description de l'exercice excel-ex-224 dcf3bd9
* **excel:** corriger description de l'exercice excel-ex-225 99776ee
* **excel:** corriger description de l'exercice excel-ex-227 70efac3
* **excel:** corriger description de l'exercice excel-ex-228 780062b
* **excel:** corriger description de l'exercice excel-ex-229 5a46ead
* **excel:** corriger description de l'exercice excel-ex-230 c341cbe
* **excel:** corriger description de l'exercice excel-ex-231 342b185
* **excel:** corriger description de l'exercice excel-ex-232 96e57e9
* **excel:** corriger description de l'exercice excel-ex-233 f5ebdd9
* **excel:** corriger description de l'exercice excel-ex-234 99cda5f
* **excel:** corriger description de l'exercice excel-ex-235 7a75603
* **excel:** corriger description de l'exercice excel-ex-236 f4bc0cd
* **excel:** corriger description et images énoncé et résultat de l'exercice excel-ex-122 2d3b2e2
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-046 f0869be
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-073 80d2a8a
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-079 5956c71
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-121 06ce129
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-158 3188045
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-159 1f6d39f
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-180 fe462c8
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-181 6a58561
* **excel:** corriger les fichiers et étapes des exercices insertion de cellules et sélection non contiguë 62b09bd
* **excel:** corriger titre et description de l'exercice excel-ex-023 aad370f
* **excel:** corriger titre et description de l'exercice excel-ex-055 75efc96
* **excel:** corriger titre et description de l'exercice excel-ex-056 cf880b1
* **excel:** corriger titre et description de l'exercice excel-ex-095 48118ae
* **excel:** corriger titre et description de l'exercice excel-ex-098 1adf9aa
* **excel:** corriger titre et description de l'exercice excel-ex-100 0c5b1b5
* **excel:** corriger titre et description de l'exercice excel-ex-101 e659369
* **excel:** corriger titre et description de l'exercice excel-ex-103 bd52409
* **excel:** corriger titre et description de l'exercice excel-ex-104 4f67e76
* **excel:** corriger titre et description de l'exercice excel-ex-105 7dc9854
* **excel:** corriger titre et description de l'exercice excel-ex-106 953530a
* **excel:** corriger titre et description de l'exercice excel-ex-107 6dd90be
* **excel:** corriger titre et description de l'exercice excel-ex-108 a2540d6
* **excel:** corriger titre et description de l'exercice excel-ex-109 a87813a
* **excel:** corriger titre et description de l'exercice excel-ex-110 8bcd7db
* **excel:** corriger titre et description de l'exercice excel-ex-111 62351c6
* **excel:** corriger titre et description de l'exercice excel-ex-112 732930a
* **excel:** corriger titre et description de l'exercice excel-ex-113 ae25461
* **excel:** corriger titre et description de l'exercice excel-ex-114 a22ab7c
* **excel:** corriger titre et description de l'exercice excel-ex-115 f5d0406
* **excel:** corriger titre et description de l'exercice excel-ex-116 44c23b0
* **excel:** corriger titre et description de l'exercice excel-ex-120 1655b1b
* **excel:** corriger titre et description de l'exercice excel-ex-124 93596e1
* **excel:** corriger titre et description de l'exercice excel-ex-125 4f122fc
* **excel:** corriger titre et description de l'exercice excel-ex-141 eaecc66
* **excel:** corriger titre et description de l'exercice excel-ex-146 364f0f5
* **excel:** corriger titre et description de l'exercice excel-ex-156 c474c74
* **excel:** corriger titre et description de l'exercice excel-ex-161 c92a35b
* **excel:** corriger titre et description de l'exercice excel-ex-162 99f2e7c
* **excel:** corriger titre et description de l'exercice excel-ex-171 2dd3c79
* **excel:** corriger titre et description de l'exercice excel-ex-175 a98be06
* **excel:** corriger titre et description de l'exercice excel-ex-184 37608d8
* **excel:** corriger titre et description de l'exercice excel-ex-185 2d45b45
* **excel:** corriger titre et description de l'exercice excel-ex-186 0bd670d
* **excel:** corriger titre et description de l'exercice excel-ex-187 7c608a8
* **excel:** corriger titre et description de l'exercice excel-ex-200 302ef39
* **excel:** corriger titre et description de l'exercice excel-ex-201 6caa5ba
* **excel:** corriger titre et description de l'exercice excel-ex-202 c2f4db8
* **excel:** corriger titre et description de l'exercice excel-ex-203 98c7c92
* **excel:** corriger titre et description de l'exercice excel-ex-204 333eb7a
* **excel:** corriger titre et description de l'exercice excel-ex-205 ca7a21b
* **excel:** corriger titre et description de l'exercice excel-ex-206 91c3dfd
* **excel:** corriger titre et description de l'exercice excel-ex-207 b71d809
* **excel:** corriger titre et description de l'exercice excel-ex-208 bfddf70
* **excel:** corriger titre et description de l'exercice excel-ex-210 66d904e
* **excel:** corriger titre et description de l'exercice excel-ex-211 2f52ed7
* **excel:** corriger titre et description de l'exercice excel-ex-214 5f401c4
* **excel:** corriger titre et description de l'exercice excel-ex-216 56df216
* **excel:** corriger titre et description de l'exercice excel-ex-217 3413c11
* **excel:** corriger titre et description de l'exercice excel-ex-220 12c8efb
* **excel:** corriger titre et description de l'exercice excel-ex-226 d757ef8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-096 b62e769
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-099 56cc1e0
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-157 8a59230
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-160 bcd33f2
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-176 54f8715
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-177 f3617f6
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-178 3fcf9e9
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-179 b1899dd
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-182 72472bb
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-212 cdf8b03
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-213 44c8bf8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-215 4c6a567
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-218 89f9ba4
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-219 ff2d044
* **excel:** réécrire d'après la source les instructions génériques de 35 exercices et corriger 4 fichiers liés 2dc97ee
* **excel:** relier chaque série de saisie à son image avec des onglets ad05de9
* **excel:** relier l'étape bouton formulaire à sa fiche d'aide 477ef5d
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie du tableau simple f8e4a04
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie et mise en couleur 2fb66e4
* **excel:** retirer les fichiers inadaptés et détailler les étapes des exercices de mise en forme 172b1db
* **excel:** retirer les fichiers inadaptés et réécrire les étapes des exercices de sélection 0871cd6
* **exercises:** apply coherence revision for Excel and PowerPoint ece0a7b
* **exercises:** interpret enonces without forcing downloads 175b928
* **exercises:** restore missing download assets for ex-043 ex-098 ex-115 and excel-ex-169 840f366
* **exercises:** restore missing expected visuals and add integrity tests d910948
* **feedback:** accents, cas du fichier existant et options côte à côte avec icônes 88d24f1
* **feedback:** consignes d'enregistrement pas à pas pour débutants e374797
* **powerpoint:** aligner assets et consignes sur les sources clic-formation 53003aa
* **powerpoint:** démarrer ex-001 sur PPT vierge sans fichier de travail 74f729d
* **ui:** afficher les titres d'étape sur une seule ligne 3c1130b
* **ui:** appliquer la typographie française autour des deux-points 6eacbe4
* **ui:** appliquer les couleurs du module Excel et PowerPoint sur la page exercice a7ec98f
* **viewer:** ameliorer bouton Dezoomer et retablir le pan a la main 155b4c8
* **viewer:** legende au-dessus, bouton Dezoomer et libelles de telechargement edcd708
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-053 7a1e55e
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-145 bf329ca
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-146 41283c9
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-150 c75b58c
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-203 4abfbc8
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-205 499fd75
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-211 16b6b42
* **word:** aligner le libellé de niveau sur le niveau de chaque exercice f91d5c1
* **word:** corriger description de l'exercice ex-212 ce8e4f8
* **word:** corriger description de l'exercice ex-213 8a2ca2e
* **word:** corriger images énoncé et résultat de l'exercice ex-040 7e282bd
* **word:** corriger images énoncé et résultat de l'exercice ex-096 6a28440
* **word:** corriger images énoncé et résultat de l'exercice ex-131 bf5dcd3
* **word:** corriger images énoncé et résultat de l'exercice ex-153 fd89808
* **word:** corriger images énoncé et résultat de l'exercice ex-154 19526fa
* **word:** corriger images énoncé et résultat de l'exercice ex-155 77993d3
* **word:** corriger images énoncé et résultat de l'exercice ex-156 055118f
* **word:** corriger images énoncé et résultat de l'exercice ex-157 d09f364
* **word:** corriger images énoncé et résultat de l'exercice ex-160 293068d
* **word:** corriger images énoncé et résultat de l'exercice ex-163 102bb68
* **word:** corriger images énoncé et résultat de l'exercice ex-165 fbc179a
* **word:** corriger images énoncé et résultat de l'exercice ex-166 7e05595
* **word:** corriger images énoncé et résultat de l'exercice ex-168 fa0d2f2
* **word:** corriger les fichiers et les étapes des exercices ex-048 et ex-065 b067d2e
* **word:** corriger titre et description de l'exercice ex-193 06ac4d6
* **word:** détaille les étapes de l'exercice Gérer les documents 1 0f48363
* **word:** reconstituer les consignes tronquées de 38 exercices et réécrire leurs critères en compétences 2c1881e
* **word:** réécrire d'après la source les instructions génériques de 27 exercices 3988995
* **word:** réécrire les étapes et critères de l'exercice mise en forme d'un courrier 3526185
* **word:** remettre dans les étapes les consignes rangées dans les critères de 47 exercices et réécrire les critères en compétences 15137df
* **word:** séparer consignes et critères de réussite de l'exercice raccourci clavier bd046a6
* **word:** séparer consignes et critères de réussite des exercices aligner du texte et paragraphes 160ef84

## [1.44.0](///compare/v0.1.27...v1.44.0) (2026-11-03)


### Features

* **assets:** servir les telechargements depuis GitHub Pages 211612e
* **core:** refondre l'accueil module avec une carte unique et un fil « vous êtes ici » 77b0cb6
* **core:** simplifier le changement d'utilisateur avec un choix par carte 8f0fe71
* **pages:** ajouter l'apercu local du site sous /Ateliers-Bureautique 4973495
* **releases:** vue utilisateur compacte et alias do rel cdda5ee
* **ui:** ajouter les fiches d'aide « Détails » sur les étapes d'exercice b80b46b


### Bug Fixes

* **assets:** disambiguate controles formulaire download names 8f0b9c6
* **assets:** remap Google Drive download links 59a1209
* **excel:** aligner le libellé de niveau sur le niveau de chaque exercice 360483f
* **excel:** clarifier l'exercice formulaire de saisie et retirer l'annexe inadaptée 7420314
* **excel:** clarifier les étapes et critères des exercices de mise en forme 3 à 6 ad874bf
* **excel:** corriger description de l'exercice excel-ex-001 50fe77f
* **excel:** corriger description de l'exercice excel-ex-002 3c828d9
* **excel:** corriger description de l'exercice excel-ex-003 92c242f
* **excel:** corriger description de l'exercice excel-ex-004 2e6f7c8
* **excel:** corriger description de l'exercice excel-ex-005 872f553
* **excel:** corriger description de l'exercice excel-ex-018 b5bb6b5
* **excel:** corriger description de l'exercice excel-ex-020 40b1c16
* **excel:** corriger description de l'exercice excel-ex-021 93b482b
* **excel:** corriger description de l'exercice excel-ex-022 ed75433
* **excel:** corriger description de l'exercice excel-ex-024 72b57e0
* **excel:** corriger description de l'exercice excel-ex-025 4738586
* **excel:** corriger description de l'exercice excel-ex-026 e8ad145
* **excel:** corriger description de l'exercice excel-ex-027 7f3e9b9
* **excel:** corriger description de l'exercice excel-ex-028 7ec2909
* **excel:** corriger description de l'exercice excel-ex-036 98e5ece
* **excel:** corriger description de l'exercice excel-ex-037 b8ca700
* **excel:** corriger description de l'exercice excel-ex-038 0a80c43
* **excel:** corriger description de l'exercice excel-ex-089 0ed205d
* **excel:** corriger description de l'exercice excel-ex-090 503fc49
* **excel:** corriger description de l'exercice excel-ex-091 88721a2
* **excel:** corriger description de l'exercice excel-ex-092 3838dea
* **excel:** corriger description de l'exercice excel-ex-093 fbeb0a9
* **excel:** corriger description de l'exercice excel-ex-094 99f43bf
* **excel:** corriger description de l'exercice excel-ex-102 623d026
* **excel:** corriger description de l'exercice excel-ex-117 97a4b5c
* **excel:** corriger description de l'exercice excel-ex-118 c33c81c
* **excel:** corriger description de l'exercice excel-ex-119 d1f1614
* **excel:** corriger description de l'exercice excel-ex-135 e9b49ac
* **excel:** corriger description de l'exercice excel-ex-136 7f84f4a
* **excel:** corriger description de l'exercice excel-ex-137 13eefb6
* **excel:** corriger description de l'exercice excel-ex-138 c7fffd8
* **excel:** corriger description de l'exercice excel-ex-139 e8766c5
* **excel:** corriger description de l'exercice excel-ex-140 b8c7eb0
* **excel:** corriger description de l'exercice excel-ex-142 4976888
* **excel:** corriger description de l'exercice excel-ex-143 f396f11
* **excel:** corriger description de l'exercice excel-ex-144 f56cf14
* **excel:** corriger description de l'exercice excel-ex-145 4153636
* **excel:** corriger description de l'exercice excel-ex-147 056a766
* **excel:** corriger description de l'exercice excel-ex-148 904d829
* **excel:** corriger description de l'exercice excel-ex-149 ca3cde7
* **excel:** corriger description de l'exercice excel-ex-150 1fd200e
* **excel:** corriger description de l'exercice excel-ex-151 032061d
* **excel:** corriger description de l'exercice excel-ex-152 9a82ba3
* **excel:** corriger description de l'exercice excel-ex-155 488ec3e
* **excel:** corriger description de l'exercice excel-ex-172 ed39434
* **excel:** corriger description de l'exercice excel-ex-173 1c03ac8
* **excel:** corriger description de l'exercice excel-ex-174 e2a000b
* **excel:** corriger description de l'exercice excel-ex-183 13db86b
* **excel:** corriger description de l'exercice excel-ex-188 cd4bfd8
* **excel:** corriger description de l'exercice excel-ex-189 0fd4967
* **excel:** corriger description de l'exercice excel-ex-190 b49f7cc
* **excel:** corriger description de l'exercice excel-ex-195 b6dc2fe
* **excel:** corriger description de l'exercice excel-ex-209 e0f87cd
* **excel:** corriger description de l'exercice excel-ex-221 7f5ecff
* **excel:** corriger description de l'exercice excel-ex-222 d1039a6
* **excel:** corriger description de l'exercice excel-ex-223 b4a1925
* **excel:** corriger description de l'exercice excel-ex-224 dcf3bd9
* **excel:** corriger description de l'exercice excel-ex-225 99776ee
* **excel:** corriger description de l'exercice excel-ex-227 70efac3
* **excel:** corriger description de l'exercice excel-ex-228 780062b
* **excel:** corriger description de l'exercice excel-ex-229 5a46ead
* **excel:** corriger description de l'exercice excel-ex-230 c341cbe
* **excel:** corriger description de l'exercice excel-ex-231 342b185
* **excel:** corriger description de l'exercice excel-ex-232 96e57e9
* **excel:** corriger description de l'exercice excel-ex-233 f5ebdd9
* **excel:** corriger description de l'exercice excel-ex-234 99cda5f
* **excel:** corriger description de l'exercice excel-ex-235 7a75603
* **excel:** corriger description de l'exercice excel-ex-236 f4bc0cd
* **excel:** corriger description et images énoncé et résultat de l'exercice excel-ex-122 2d3b2e2
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-046 f0869be
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-073 80d2a8a
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-079 5956c71
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-121 06ce129
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-158 3188045
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-159 1f6d39f
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-180 fe462c8
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-181 6a58561
* **excel:** corriger les fichiers et étapes des exercices insertion de cellules et sélection non contiguë 62b09bd
* **excel:** corriger titre et description de l'exercice excel-ex-023 aad370f
* **excel:** corriger titre et description de l'exercice excel-ex-055 75efc96
* **excel:** corriger titre et description de l'exercice excel-ex-056 cf880b1
* **excel:** corriger titre et description de l'exercice excel-ex-095 48118ae
* **excel:** corriger titre et description de l'exercice excel-ex-098 1adf9aa
* **excel:** corriger titre et description de l'exercice excel-ex-100 0c5b1b5
* **excel:** corriger titre et description de l'exercice excel-ex-101 e659369
* **excel:** corriger titre et description de l'exercice excel-ex-103 bd52409
* **excel:** corriger titre et description de l'exercice excel-ex-104 4f67e76
* **excel:** corriger titre et description de l'exercice excel-ex-105 7dc9854
* **excel:** corriger titre et description de l'exercice excel-ex-106 953530a
* **excel:** corriger titre et description de l'exercice excel-ex-107 6dd90be
* **excel:** corriger titre et description de l'exercice excel-ex-108 a2540d6
* **excel:** corriger titre et description de l'exercice excel-ex-109 a87813a
* **excel:** corriger titre et description de l'exercice excel-ex-110 8bcd7db
* **excel:** corriger titre et description de l'exercice excel-ex-111 62351c6
* **excel:** corriger titre et description de l'exercice excel-ex-112 732930a
* **excel:** corriger titre et description de l'exercice excel-ex-113 ae25461
* **excel:** corriger titre et description de l'exercice excel-ex-114 a22ab7c
* **excel:** corriger titre et description de l'exercice excel-ex-115 f5d0406
* **excel:** corriger titre et description de l'exercice excel-ex-116 44c23b0
* **excel:** corriger titre et description de l'exercice excel-ex-120 1655b1b
* **excel:** corriger titre et description de l'exercice excel-ex-124 93596e1
* **excel:** corriger titre et description de l'exercice excel-ex-125 4f122fc
* **excel:** corriger titre et description de l'exercice excel-ex-141 eaecc66
* **excel:** corriger titre et description de l'exercice excel-ex-146 364f0f5
* **excel:** corriger titre et description de l'exercice excel-ex-156 c474c74
* **excel:** corriger titre et description de l'exercice excel-ex-161 c92a35b
* **excel:** corriger titre et description de l'exercice excel-ex-162 99f2e7c
* **excel:** corriger titre et description de l'exercice excel-ex-171 2dd3c79
* **excel:** corriger titre et description de l'exercice excel-ex-175 a98be06
* **excel:** corriger titre et description de l'exercice excel-ex-184 37608d8
* **excel:** corriger titre et description de l'exercice excel-ex-185 2d45b45
* **excel:** corriger titre et description de l'exercice excel-ex-186 0bd670d
* **excel:** corriger titre et description de l'exercice excel-ex-187 7c608a8
* **excel:** corriger titre et description de l'exercice excel-ex-200 302ef39
* **excel:** corriger titre et description de l'exercice excel-ex-201 6caa5ba
* **excel:** corriger titre et description de l'exercice excel-ex-202 c2f4db8
* **excel:** corriger titre et description de l'exercice excel-ex-203 98c7c92
* **excel:** corriger titre et description de l'exercice excel-ex-204 333eb7a
* **excel:** corriger titre et description de l'exercice excel-ex-205 ca7a21b
* **excel:** corriger titre et description de l'exercice excel-ex-206 91c3dfd
* **excel:** corriger titre et description de l'exercice excel-ex-207 b71d809
* **excel:** corriger titre et description de l'exercice excel-ex-208 bfddf70
* **excel:** corriger titre et description de l'exercice excel-ex-210 66d904e
* **excel:** corriger titre et description de l'exercice excel-ex-211 2f52ed7
* **excel:** corriger titre et description de l'exercice excel-ex-214 5f401c4
* **excel:** corriger titre et description de l'exercice excel-ex-216 56df216
* **excel:** corriger titre et description de l'exercice excel-ex-217 3413c11
* **excel:** corriger titre et description de l'exercice excel-ex-220 12c8efb
* **excel:** corriger titre et description de l'exercice excel-ex-226 d757ef8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-096 b62e769
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-099 56cc1e0
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-157 8a59230
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-160 bcd33f2
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-176 54f8715
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-177 f3617f6
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-178 3fcf9e9
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-179 b1899dd
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-182 72472bb
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-212 cdf8b03
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-213 44c8bf8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-215 4c6a567
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-218 89f9ba4
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-219 ff2d044
* **excel:** réécrire d'après la source les instructions génériques de 35 exercices et corriger 4 fichiers liés 2dc97ee
* **excel:** relier chaque série de saisie à son image avec des onglets ad05de9
* **excel:** relier l'étape bouton formulaire à sa fiche d'aide 477ef5d
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie du tableau simple f8e4a04
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie et mise en couleur 2fb66e4
* **excel:** retirer les fichiers inadaptés et détailler les étapes des exercices de mise en forme 172b1db
* **excel:** retirer les fichiers inadaptés et réécrire les étapes des exercices de sélection 0871cd6
* **exercises:** apply coherence revision for Excel and PowerPoint ece0a7b
* **exercises:** interpret enonces without forcing downloads 175b928
* **exercises:** restore missing download assets for ex-043 ex-098 ex-115 and excel-ex-169 840f366
* **exercises:** restore missing expected visuals and add integrity tests d910948
* **feedback:** accents, cas du fichier existant et options côte à côte avec icônes 88d24f1
* **feedback:** consignes d'enregistrement pas à pas pour débutants e374797
* **powerpoint:** aligner assets et consignes sur les sources clic-formation 53003aa
* **powerpoint:** démarrer ex-001 sur PPT vierge sans fichier de travail 74f729d
* **ui:** afficher les titres d'étape sur une seule ligne 3c1130b
* **ui:** appliquer la typographie française autour des deux-points 6eacbe4
* **viewer:** ameliorer bouton Dezoomer et retablir le pan a la main 155b4c8
* **viewer:** legende au-dessus, bouton Dezoomer et libelles de telechargement edcd708
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-053 7a1e55e
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-145 bf329ca
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-146 41283c9
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-150 c75b58c
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-203 4abfbc8
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-205 499fd75
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-211 16b6b42
* **word:** aligner le libellé de niveau sur le niveau de chaque exercice f91d5c1
* **word:** corriger description de l'exercice ex-212 ce8e4f8
* **word:** corriger description de l'exercice ex-213 8a2ca2e
* **word:** corriger images énoncé et résultat de l'exercice ex-040 7e282bd
* **word:** corriger images énoncé et résultat de l'exercice ex-096 6a28440
* **word:** corriger images énoncé et résultat de l'exercice ex-131 bf5dcd3
* **word:** corriger images énoncé et résultat de l'exercice ex-153 fd89808
* **word:** corriger images énoncé et résultat de l'exercice ex-154 19526fa
* **word:** corriger images énoncé et résultat de l'exercice ex-155 77993d3
* **word:** corriger images énoncé et résultat de l'exercice ex-156 055118f
* **word:** corriger images énoncé et résultat de l'exercice ex-157 d09f364
* **word:** corriger images énoncé et résultat de l'exercice ex-160 293068d
* **word:** corriger images énoncé et résultat de l'exercice ex-163 102bb68
* **word:** corriger images énoncé et résultat de l'exercice ex-165 fbc179a
* **word:** corriger images énoncé et résultat de l'exercice ex-166 7e05595
* **word:** corriger images énoncé et résultat de l'exercice ex-168 fa0d2f2
* **word:** corriger les fichiers et les étapes des exercices ex-048 et ex-065 b067d2e
* **word:** corriger titre et description de l'exercice ex-193 06ac4d6
* **word:** détaille les étapes de l'exercice Gérer les documents 1 0f48363
* **word:** reconstituer les consignes tronquées de 38 exercices et réécrire leurs critères en compétences 2c1881e
* **word:** réécrire d'après la source les instructions génériques de 27 exercices 3988995
* **word:** réécrire les étapes et critères de l'exercice mise en forme d'un courrier 3526185
* **word:** remettre dans les étapes les consignes rangées dans les critères de 47 exercices et réécrire les critères en compétences 15137df
* **word:** séparer consignes et critères de réussite de l'exercice raccourci clavier bd046a6
* **word:** séparer consignes et critères de réussite des exercices aligner du texte et paragraphes 160ef84

## [1.43.0](///compare/v0.1.27...v1.43.0) (2026-11-03)


### Features

* **assets:** servir les telechargements depuis GitHub Pages 211612e
* **core:** simplifier le changement d'utilisateur avec un choix par carte 8f0fe71
* **pages:** ajouter l'apercu local du site sous /Ateliers-Bureautique 4973495
* **releases:** vue utilisateur compacte et alias do rel cdda5ee
* **ui:** ajouter les fiches d'aide « Détails » sur les étapes d'exercice b80b46b


### Bug Fixes

* **assets:** disambiguate controles formulaire download names 8f0b9c6
* **assets:** remap Google Drive download links 59a1209
* **excel:** aligner le libellé de niveau sur le niveau de chaque exercice 360483f
* **excel:** clarifier l'exercice formulaire de saisie et retirer l'annexe inadaptée 7420314
* **excel:** clarifier les étapes et critères des exercices de mise en forme 3 à 6 ad874bf
* **excel:** corriger description de l'exercice excel-ex-001 50fe77f
* **excel:** corriger description de l'exercice excel-ex-002 3c828d9
* **excel:** corriger description de l'exercice excel-ex-003 92c242f
* **excel:** corriger description de l'exercice excel-ex-004 2e6f7c8
* **excel:** corriger description de l'exercice excel-ex-005 872f553
* **excel:** corriger description de l'exercice excel-ex-018 b5bb6b5
* **excel:** corriger description de l'exercice excel-ex-020 40b1c16
* **excel:** corriger description de l'exercice excel-ex-021 93b482b
* **excel:** corriger description de l'exercice excel-ex-022 ed75433
* **excel:** corriger description de l'exercice excel-ex-024 72b57e0
* **excel:** corriger description de l'exercice excel-ex-025 4738586
* **excel:** corriger description de l'exercice excel-ex-026 e8ad145
* **excel:** corriger description de l'exercice excel-ex-027 7f3e9b9
* **excel:** corriger description de l'exercice excel-ex-028 7ec2909
* **excel:** corriger description de l'exercice excel-ex-036 98e5ece
* **excel:** corriger description de l'exercice excel-ex-037 b8ca700
* **excel:** corriger description de l'exercice excel-ex-038 0a80c43
* **excel:** corriger description de l'exercice excel-ex-089 0ed205d
* **excel:** corriger description de l'exercice excel-ex-090 503fc49
* **excel:** corriger description de l'exercice excel-ex-091 88721a2
* **excel:** corriger description de l'exercice excel-ex-092 3838dea
* **excel:** corriger description de l'exercice excel-ex-093 fbeb0a9
* **excel:** corriger description de l'exercice excel-ex-094 99f43bf
* **excel:** corriger description de l'exercice excel-ex-102 623d026
* **excel:** corriger description de l'exercice excel-ex-117 97a4b5c
* **excel:** corriger description de l'exercice excel-ex-118 c33c81c
* **excel:** corriger description de l'exercice excel-ex-119 d1f1614
* **excel:** corriger description de l'exercice excel-ex-135 e9b49ac
* **excel:** corriger description de l'exercice excel-ex-136 7f84f4a
* **excel:** corriger description de l'exercice excel-ex-137 13eefb6
* **excel:** corriger description de l'exercice excel-ex-138 c7fffd8
* **excel:** corriger description de l'exercice excel-ex-139 e8766c5
* **excel:** corriger description de l'exercice excel-ex-140 b8c7eb0
* **excel:** corriger description de l'exercice excel-ex-142 4976888
* **excel:** corriger description de l'exercice excel-ex-143 f396f11
* **excel:** corriger description de l'exercice excel-ex-144 f56cf14
* **excel:** corriger description de l'exercice excel-ex-145 4153636
* **excel:** corriger description de l'exercice excel-ex-147 056a766
* **excel:** corriger description de l'exercice excel-ex-148 904d829
* **excel:** corriger description de l'exercice excel-ex-149 ca3cde7
* **excel:** corriger description de l'exercice excel-ex-150 1fd200e
* **excel:** corriger description de l'exercice excel-ex-151 032061d
* **excel:** corriger description de l'exercice excel-ex-152 9a82ba3
* **excel:** corriger description de l'exercice excel-ex-155 488ec3e
* **excel:** corriger description de l'exercice excel-ex-172 ed39434
* **excel:** corriger description de l'exercice excel-ex-173 1c03ac8
* **excel:** corriger description de l'exercice excel-ex-174 e2a000b
* **excel:** corriger description de l'exercice excel-ex-183 13db86b
* **excel:** corriger description de l'exercice excel-ex-188 cd4bfd8
* **excel:** corriger description de l'exercice excel-ex-189 0fd4967
* **excel:** corriger description de l'exercice excel-ex-190 b49f7cc
* **excel:** corriger description de l'exercice excel-ex-195 b6dc2fe
* **excel:** corriger description de l'exercice excel-ex-209 e0f87cd
* **excel:** corriger description de l'exercice excel-ex-221 7f5ecff
* **excel:** corriger description de l'exercice excel-ex-222 d1039a6
* **excel:** corriger description de l'exercice excel-ex-223 b4a1925
* **excel:** corriger description de l'exercice excel-ex-224 dcf3bd9
* **excel:** corriger description de l'exercice excel-ex-225 99776ee
* **excel:** corriger description de l'exercice excel-ex-227 70efac3
* **excel:** corriger description de l'exercice excel-ex-228 780062b
* **excel:** corriger description de l'exercice excel-ex-229 5a46ead
* **excel:** corriger description de l'exercice excel-ex-230 c341cbe
* **excel:** corriger description de l'exercice excel-ex-231 342b185
* **excel:** corriger description de l'exercice excel-ex-232 96e57e9
* **excel:** corriger description de l'exercice excel-ex-233 f5ebdd9
* **excel:** corriger description de l'exercice excel-ex-234 99cda5f
* **excel:** corriger description de l'exercice excel-ex-235 7a75603
* **excel:** corriger description de l'exercice excel-ex-236 f4bc0cd
* **excel:** corriger description et images énoncé et résultat de l'exercice excel-ex-122 2d3b2e2
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-046 f0869be
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-073 80d2a8a
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-079 5956c71
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-121 06ce129
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-158 3188045
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-159 1f6d39f
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-180 fe462c8
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-181 6a58561
* **excel:** corriger les fichiers et étapes des exercices insertion de cellules et sélection non contiguë 62b09bd
* **excel:** corriger titre et description de l'exercice excel-ex-023 aad370f
* **excel:** corriger titre et description de l'exercice excel-ex-055 75efc96
* **excel:** corriger titre et description de l'exercice excel-ex-056 cf880b1
* **excel:** corriger titre et description de l'exercice excel-ex-095 48118ae
* **excel:** corriger titre et description de l'exercice excel-ex-098 1adf9aa
* **excel:** corriger titre et description de l'exercice excel-ex-100 0c5b1b5
* **excel:** corriger titre et description de l'exercice excel-ex-101 e659369
* **excel:** corriger titre et description de l'exercice excel-ex-103 bd52409
* **excel:** corriger titre et description de l'exercice excel-ex-104 4f67e76
* **excel:** corriger titre et description de l'exercice excel-ex-105 7dc9854
* **excel:** corriger titre et description de l'exercice excel-ex-106 953530a
* **excel:** corriger titre et description de l'exercice excel-ex-107 6dd90be
* **excel:** corriger titre et description de l'exercice excel-ex-108 a2540d6
* **excel:** corriger titre et description de l'exercice excel-ex-109 a87813a
* **excel:** corriger titre et description de l'exercice excel-ex-110 8bcd7db
* **excel:** corriger titre et description de l'exercice excel-ex-111 62351c6
* **excel:** corriger titre et description de l'exercice excel-ex-112 732930a
* **excel:** corriger titre et description de l'exercice excel-ex-113 ae25461
* **excel:** corriger titre et description de l'exercice excel-ex-114 a22ab7c
* **excel:** corriger titre et description de l'exercice excel-ex-115 f5d0406
* **excel:** corriger titre et description de l'exercice excel-ex-116 44c23b0
* **excel:** corriger titre et description de l'exercice excel-ex-120 1655b1b
* **excel:** corriger titre et description de l'exercice excel-ex-124 93596e1
* **excel:** corriger titre et description de l'exercice excel-ex-125 4f122fc
* **excel:** corriger titre et description de l'exercice excel-ex-141 eaecc66
* **excel:** corriger titre et description de l'exercice excel-ex-146 364f0f5
* **excel:** corriger titre et description de l'exercice excel-ex-156 c474c74
* **excel:** corriger titre et description de l'exercice excel-ex-161 c92a35b
* **excel:** corriger titre et description de l'exercice excel-ex-162 99f2e7c
* **excel:** corriger titre et description de l'exercice excel-ex-171 2dd3c79
* **excel:** corriger titre et description de l'exercice excel-ex-175 a98be06
* **excel:** corriger titre et description de l'exercice excel-ex-184 37608d8
* **excel:** corriger titre et description de l'exercice excel-ex-185 2d45b45
* **excel:** corriger titre et description de l'exercice excel-ex-186 0bd670d
* **excel:** corriger titre et description de l'exercice excel-ex-187 7c608a8
* **excel:** corriger titre et description de l'exercice excel-ex-200 302ef39
* **excel:** corriger titre et description de l'exercice excel-ex-201 6caa5ba
* **excel:** corriger titre et description de l'exercice excel-ex-202 c2f4db8
* **excel:** corriger titre et description de l'exercice excel-ex-203 98c7c92
* **excel:** corriger titre et description de l'exercice excel-ex-204 333eb7a
* **excel:** corriger titre et description de l'exercice excel-ex-205 ca7a21b
* **excel:** corriger titre et description de l'exercice excel-ex-206 91c3dfd
* **excel:** corriger titre et description de l'exercice excel-ex-207 b71d809
* **excel:** corriger titre et description de l'exercice excel-ex-208 bfddf70
* **excel:** corriger titre et description de l'exercice excel-ex-210 66d904e
* **excel:** corriger titre et description de l'exercice excel-ex-211 2f52ed7
* **excel:** corriger titre et description de l'exercice excel-ex-214 5f401c4
* **excel:** corriger titre et description de l'exercice excel-ex-216 56df216
* **excel:** corriger titre et description de l'exercice excel-ex-217 3413c11
* **excel:** corriger titre et description de l'exercice excel-ex-220 12c8efb
* **excel:** corriger titre et description de l'exercice excel-ex-226 d757ef8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-096 b62e769
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-099 56cc1e0
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-157 8a59230
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-160 bcd33f2
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-176 54f8715
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-177 f3617f6
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-178 3fcf9e9
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-179 b1899dd
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-182 72472bb
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-212 cdf8b03
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-213 44c8bf8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-215 4c6a567
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-218 89f9ba4
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-219 ff2d044
* **excel:** réécrire d'après la source les instructions génériques de 35 exercices et corriger 4 fichiers liés 2dc97ee
* **excel:** relier chaque série de saisie à son image avec des onglets ad05de9
* **excel:** relier l'étape bouton formulaire à sa fiche d'aide 477ef5d
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie du tableau simple f8e4a04
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie et mise en couleur 2fb66e4
* **excel:** retirer les fichiers inadaptés et détailler les étapes des exercices de mise en forme 172b1db
* **excel:** retirer les fichiers inadaptés et réécrire les étapes des exercices de sélection 0871cd6
* **exercises:** apply coherence revision for Excel and PowerPoint ece0a7b
* **exercises:** interpret enonces without forcing downloads 175b928
* **exercises:** restore missing download assets for ex-043 ex-098 ex-115 and excel-ex-169 840f366
* **exercises:** restore missing expected visuals and add integrity tests d910948
* **feedback:** accents, cas du fichier existant et options côte à côte avec icônes 88d24f1
* **feedback:** consignes d'enregistrement pas à pas pour débutants e374797
* **powerpoint:** aligner assets et consignes sur les sources clic-formation 53003aa
* **powerpoint:** démarrer ex-001 sur PPT vierge sans fichier de travail 74f729d
* **ui:** afficher les titres d'étape sur une seule ligne 3c1130b
* **ui:** appliquer la typographie française autour des deux-points 6eacbe4
* **viewer:** ameliorer bouton Dezoomer et retablir le pan a la main 155b4c8
* **viewer:** legende au-dessus, bouton Dezoomer et libelles de telechargement edcd708
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-053 7a1e55e
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-145 bf329ca
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-146 41283c9
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-150 c75b58c
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-203 4abfbc8
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-205 499fd75
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-211 16b6b42
* **word:** aligner le libellé de niveau sur le niveau de chaque exercice f91d5c1
* **word:** corriger description de l'exercice ex-212 ce8e4f8
* **word:** corriger description de l'exercice ex-213 8a2ca2e
* **word:** corriger images énoncé et résultat de l'exercice ex-040 7e282bd
* **word:** corriger images énoncé et résultat de l'exercice ex-096 6a28440
* **word:** corriger images énoncé et résultat de l'exercice ex-131 bf5dcd3
* **word:** corriger images énoncé et résultat de l'exercice ex-153 fd89808
* **word:** corriger images énoncé et résultat de l'exercice ex-154 19526fa
* **word:** corriger images énoncé et résultat de l'exercice ex-155 77993d3
* **word:** corriger images énoncé et résultat de l'exercice ex-156 055118f
* **word:** corriger images énoncé et résultat de l'exercice ex-157 d09f364
* **word:** corriger images énoncé et résultat de l'exercice ex-160 293068d
* **word:** corriger images énoncé et résultat de l'exercice ex-163 102bb68
* **word:** corriger images énoncé et résultat de l'exercice ex-165 fbc179a
* **word:** corriger images énoncé et résultat de l'exercice ex-166 7e05595
* **word:** corriger images énoncé et résultat de l'exercice ex-168 fa0d2f2
* **word:** corriger les fichiers et les étapes des exercices ex-048 et ex-065 b067d2e
* **word:** corriger titre et description de l'exercice ex-193 06ac4d6
* **word:** détaille les étapes de l'exercice Gérer les documents 1 0f48363
* **word:** reconstituer les consignes tronquées de 38 exercices et réécrire leurs critères en compétences 2c1881e
* **word:** réécrire d'après la source les instructions génériques de 27 exercices 3988995
* **word:** réécrire les étapes et critères de l'exercice mise en forme d'un courrier 3526185
* **word:** remettre dans les étapes les consignes rangées dans les critères de 47 exercices et réécrire les critères en compétences 15137df
* **word:** séparer consignes et critères de réussite de l'exercice raccourci clavier bd046a6
* **word:** séparer consignes et critères de réussite des exercices aligner du texte et paragraphes 160ef84

## [1.42.0](///compare/v0.1.27...v1.42.0) (2026-11-02)


### Features

* **assets:** servir les telechargements depuis GitHub Pages 211612e
* **pages:** ajouter l'apercu local du site sous /Ateliers-Bureautique 4973495
* **releases:** vue utilisateur compacte et alias do rel cdda5ee
* **ui:** ajouter les fiches d'aide « Détails » sur les étapes d'exercice b80b46b


### Bug Fixes

* **assets:** disambiguate controles formulaire download names 8f0b9c6
* **assets:** remap Google Drive download links 59a1209
* **excel:** aligner le libellé de niveau sur le niveau de chaque exercice 360483f
* **excel:** clarifier l'exercice formulaire de saisie et retirer l'annexe inadaptée 7420314
* **excel:** clarifier les étapes et critères des exercices de mise en forme 3 à 6 ad874bf
* **excel:** corriger description de l'exercice excel-ex-001 50fe77f
* **excel:** corriger description de l'exercice excel-ex-002 3c828d9
* **excel:** corriger description de l'exercice excel-ex-003 92c242f
* **excel:** corriger description de l'exercice excel-ex-004 2e6f7c8
* **excel:** corriger description de l'exercice excel-ex-005 872f553
* **excel:** corriger description de l'exercice excel-ex-018 b5bb6b5
* **excel:** corriger description de l'exercice excel-ex-020 40b1c16
* **excel:** corriger description de l'exercice excel-ex-021 93b482b
* **excel:** corriger description de l'exercice excel-ex-022 ed75433
* **excel:** corriger description de l'exercice excel-ex-024 72b57e0
* **excel:** corriger description de l'exercice excel-ex-025 4738586
* **excel:** corriger description de l'exercice excel-ex-026 e8ad145
* **excel:** corriger description de l'exercice excel-ex-027 7f3e9b9
* **excel:** corriger description de l'exercice excel-ex-028 7ec2909
* **excel:** corriger description de l'exercice excel-ex-036 98e5ece
* **excel:** corriger description de l'exercice excel-ex-037 b8ca700
* **excel:** corriger description de l'exercice excel-ex-038 0a80c43
* **excel:** corriger description de l'exercice excel-ex-089 0ed205d
* **excel:** corriger description de l'exercice excel-ex-090 503fc49
* **excel:** corriger description de l'exercice excel-ex-091 88721a2
* **excel:** corriger description de l'exercice excel-ex-092 3838dea
* **excel:** corriger description de l'exercice excel-ex-093 fbeb0a9
* **excel:** corriger description de l'exercice excel-ex-094 99f43bf
* **excel:** corriger description de l'exercice excel-ex-102 623d026
* **excel:** corriger description de l'exercice excel-ex-117 97a4b5c
* **excel:** corriger description de l'exercice excel-ex-118 c33c81c
* **excel:** corriger description de l'exercice excel-ex-119 d1f1614
* **excel:** corriger description de l'exercice excel-ex-135 e9b49ac
* **excel:** corriger description de l'exercice excel-ex-136 7f84f4a
* **excel:** corriger description de l'exercice excel-ex-137 13eefb6
* **excel:** corriger description de l'exercice excel-ex-138 c7fffd8
* **excel:** corriger description de l'exercice excel-ex-139 e8766c5
* **excel:** corriger description de l'exercice excel-ex-140 b8c7eb0
* **excel:** corriger description de l'exercice excel-ex-142 4976888
* **excel:** corriger description de l'exercice excel-ex-143 f396f11
* **excel:** corriger description de l'exercice excel-ex-144 f56cf14
* **excel:** corriger description de l'exercice excel-ex-145 4153636
* **excel:** corriger description de l'exercice excel-ex-147 056a766
* **excel:** corriger description de l'exercice excel-ex-148 904d829
* **excel:** corriger description de l'exercice excel-ex-149 ca3cde7
* **excel:** corriger description de l'exercice excel-ex-150 1fd200e
* **excel:** corriger description de l'exercice excel-ex-151 032061d
* **excel:** corriger description de l'exercice excel-ex-152 9a82ba3
* **excel:** corriger description de l'exercice excel-ex-155 488ec3e
* **excel:** corriger description de l'exercice excel-ex-172 ed39434
* **excel:** corriger description de l'exercice excel-ex-173 1c03ac8
* **excel:** corriger description de l'exercice excel-ex-174 e2a000b
* **excel:** corriger description de l'exercice excel-ex-183 13db86b
* **excel:** corriger description de l'exercice excel-ex-188 cd4bfd8
* **excel:** corriger description de l'exercice excel-ex-189 0fd4967
* **excel:** corriger description de l'exercice excel-ex-190 b49f7cc
* **excel:** corriger description de l'exercice excel-ex-195 b6dc2fe
* **excel:** corriger description de l'exercice excel-ex-209 e0f87cd
* **excel:** corriger description de l'exercice excel-ex-221 7f5ecff
* **excel:** corriger description de l'exercice excel-ex-222 d1039a6
* **excel:** corriger description de l'exercice excel-ex-223 b4a1925
* **excel:** corriger description de l'exercice excel-ex-224 dcf3bd9
* **excel:** corriger description de l'exercice excel-ex-225 99776ee
* **excel:** corriger description de l'exercice excel-ex-227 70efac3
* **excel:** corriger description de l'exercice excel-ex-228 780062b
* **excel:** corriger description de l'exercice excel-ex-229 5a46ead
* **excel:** corriger description de l'exercice excel-ex-230 c341cbe
* **excel:** corriger description de l'exercice excel-ex-231 342b185
* **excel:** corriger description de l'exercice excel-ex-232 96e57e9
* **excel:** corriger description de l'exercice excel-ex-233 f5ebdd9
* **excel:** corriger description de l'exercice excel-ex-234 99cda5f
* **excel:** corriger description de l'exercice excel-ex-235 7a75603
* **excel:** corriger description de l'exercice excel-ex-236 f4bc0cd
* **excel:** corriger description et images énoncé et résultat de l'exercice excel-ex-122 2d3b2e2
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-046 f0869be
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-073 80d2a8a
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-079 5956c71
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-121 06ce129
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-158 3188045
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-159 1f6d39f
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-180 fe462c8
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-181 6a58561
* **excel:** corriger les fichiers et étapes des exercices insertion de cellules et sélection non contiguë 62b09bd
* **excel:** corriger titre et description de l'exercice excel-ex-023 aad370f
* **excel:** corriger titre et description de l'exercice excel-ex-055 75efc96
* **excel:** corriger titre et description de l'exercice excel-ex-056 cf880b1
* **excel:** corriger titre et description de l'exercice excel-ex-095 48118ae
* **excel:** corriger titre et description de l'exercice excel-ex-098 1adf9aa
* **excel:** corriger titre et description de l'exercice excel-ex-100 0c5b1b5
* **excel:** corriger titre et description de l'exercice excel-ex-101 e659369
* **excel:** corriger titre et description de l'exercice excel-ex-103 bd52409
* **excel:** corriger titre et description de l'exercice excel-ex-104 4f67e76
* **excel:** corriger titre et description de l'exercice excel-ex-105 7dc9854
* **excel:** corriger titre et description de l'exercice excel-ex-106 953530a
* **excel:** corriger titre et description de l'exercice excel-ex-107 6dd90be
* **excel:** corriger titre et description de l'exercice excel-ex-108 a2540d6
* **excel:** corriger titre et description de l'exercice excel-ex-109 a87813a
* **excel:** corriger titre et description de l'exercice excel-ex-110 8bcd7db
* **excel:** corriger titre et description de l'exercice excel-ex-111 62351c6
* **excel:** corriger titre et description de l'exercice excel-ex-112 732930a
* **excel:** corriger titre et description de l'exercice excel-ex-113 ae25461
* **excel:** corriger titre et description de l'exercice excel-ex-114 a22ab7c
* **excel:** corriger titre et description de l'exercice excel-ex-115 f5d0406
* **excel:** corriger titre et description de l'exercice excel-ex-116 44c23b0
* **excel:** corriger titre et description de l'exercice excel-ex-120 1655b1b
* **excel:** corriger titre et description de l'exercice excel-ex-124 93596e1
* **excel:** corriger titre et description de l'exercice excel-ex-125 4f122fc
* **excel:** corriger titre et description de l'exercice excel-ex-141 eaecc66
* **excel:** corriger titre et description de l'exercice excel-ex-146 364f0f5
* **excel:** corriger titre et description de l'exercice excel-ex-156 c474c74
* **excel:** corriger titre et description de l'exercice excel-ex-161 c92a35b
* **excel:** corriger titre et description de l'exercice excel-ex-162 99f2e7c
* **excel:** corriger titre et description de l'exercice excel-ex-171 2dd3c79
* **excel:** corriger titre et description de l'exercice excel-ex-175 a98be06
* **excel:** corriger titre et description de l'exercice excel-ex-184 37608d8
* **excel:** corriger titre et description de l'exercice excel-ex-185 2d45b45
* **excel:** corriger titre et description de l'exercice excel-ex-186 0bd670d
* **excel:** corriger titre et description de l'exercice excel-ex-187 7c608a8
* **excel:** corriger titre et description de l'exercice excel-ex-200 302ef39
* **excel:** corriger titre et description de l'exercice excel-ex-201 6caa5ba
* **excel:** corriger titre et description de l'exercice excel-ex-202 c2f4db8
* **excel:** corriger titre et description de l'exercice excel-ex-203 98c7c92
* **excel:** corriger titre et description de l'exercice excel-ex-204 333eb7a
* **excel:** corriger titre et description de l'exercice excel-ex-205 ca7a21b
* **excel:** corriger titre et description de l'exercice excel-ex-206 91c3dfd
* **excel:** corriger titre et description de l'exercice excel-ex-207 b71d809
* **excel:** corriger titre et description de l'exercice excel-ex-208 bfddf70
* **excel:** corriger titre et description de l'exercice excel-ex-210 66d904e
* **excel:** corriger titre et description de l'exercice excel-ex-211 2f52ed7
* **excel:** corriger titre et description de l'exercice excel-ex-214 5f401c4
* **excel:** corriger titre et description de l'exercice excel-ex-216 56df216
* **excel:** corriger titre et description de l'exercice excel-ex-217 3413c11
* **excel:** corriger titre et description de l'exercice excel-ex-220 12c8efb
* **excel:** corriger titre et description de l'exercice excel-ex-226 d757ef8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-096 b62e769
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-099 56cc1e0
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-157 8a59230
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-160 bcd33f2
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-176 54f8715
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-177 f3617f6
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-178 3fcf9e9
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-179 b1899dd
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-182 72472bb
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-212 cdf8b03
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-213 44c8bf8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-215 4c6a567
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-218 89f9ba4
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-219 ff2d044
* **excel:** réécrire d'après la source les instructions génériques de 35 exercices et corriger 4 fichiers liés 2dc97ee
* **excel:** relier chaque série de saisie à son image avec des onglets ad05de9
* **excel:** relier l'étape bouton formulaire à sa fiche d'aide 477ef5d
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie du tableau simple f8e4a04
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie et mise en couleur 2fb66e4
* **excel:** retirer les fichiers inadaptés et détailler les étapes des exercices de mise en forme 172b1db
* **excel:** retirer les fichiers inadaptés et réécrire les étapes des exercices de sélection 0871cd6
* **exercises:** apply coherence revision for Excel and PowerPoint ece0a7b
* **exercises:** interpret enonces without forcing downloads 175b928
* **exercises:** restore missing download assets for ex-043 ex-098 ex-115 and excel-ex-169 840f366
* **exercises:** restore missing expected visuals and add integrity tests d910948
* **feedback:** accents, cas du fichier existant et options côte à côte avec icônes 88d24f1
* **feedback:** consignes d'enregistrement pas à pas pour débutants e374797
* **powerpoint:** aligner assets et consignes sur les sources clic-formation 53003aa
* **powerpoint:** démarrer ex-001 sur PPT vierge sans fichier de travail 74f729d
* **ui:** afficher les titres d'étape sur une seule ligne 3c1130b
* **ui:** appliquer la typographie française autour des deux-points 6eacbe4
* **viewer:** ameliorer bouton Dezoomer et retablir le pan a la main 155b4c8
* **viewer:** legende au-dessus, bouton Dezoomer et libelles de telechargement edcd708
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-053 7a1e55e
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-145 bf329ca
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-146 41283c9
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-150 c75b58c
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-203 4abfbc8
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-205 499fd75
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-211 16b6b42
* **word:** aligner le libellé de niveau sur le niveau de chaque exercice f91d5c1
* **word:** corriger description de l'exercice ex-212 ce8e4f8
* **word:** corriger description de l'exercice ex-213 8a2ca2e
* **word:** corriger images énoncé et résultat de l'exercice ex-040 7e282bd
* **word:** corriger images énoncé et résultat de l'exercice ex-096 6a28440
* **word:** corriger images énoncé et résultat de l'exercice ex-131 bf5dcd3
* **word:** corriger images énoncé et résultat de l'exercice ex-153 fd89808
* **word:** corriger images énoncé et résultat de l'exercice ex-154 19526fa
* **word:** corriger images énoncé et résultat de l'exercice ex-155 77993d3
* **word:** corriger images énoncé et résultat de l'exercice ex-156 055118f
* **word:** corriger images énoncé et résultat de l'exercice ex-157 d09f364
* **word:** corriger images énoncé et résultat de l'exercice ex-160 293068d
* **word:** corriger images énoncé et résultat de l'exercice ex-163 102bb68
* **word:** corriger images énoncé et résultat de l'exercice ex-165 fbc179a
* **word:** corriger images énoncé et résultat de l'exercice ex-166 7e05595
* **word:** corriger images énoncé et résultat de l'exercice ex-168 fa0d2f2
* **word:** corriger les fichiers et les étapes des exercices ex-048 et ex-065 b067d2e
* **word:** corriger titre et description de l'exercice ex-193 06ac4d6
* **word:** détaille les étapes de l'exercice Gérer les documents 1 0f48363
* **word:** reconstituer les consignes tronquées de 38 exercices et réécrire leurs critères en compétences 2c1881e
* **word:** réécrire d'après la source les instructions génériques de 27 exercices 3988995
* **word:** réécrire les étapes et critères de l'exercice mise en forme d'un courrier 3526185
* **word:** remettre dans les étapes les consignes rangées dans les critères de 47 exercices et réécrire les critères en compétences 15137df
* **word:** séparer consignes et critères de réussite de l'exercice raccourci clavier bd046a6
* **word:** séparer consignes et critères de réussite des exercices aligner du texte et paragraphes 160ef84

## [1.41.0](///compare/v0.1.27...v1.41.0) (2026-10-26)


### Features

* **assets:** servir les telechargements depuis GitHub Pages 211612e
* **pages:** ajouter l'apercu local du site sous /Ateliers-Bureautique 4973495
* **releases:** vue utilisateur compacte et alias do rel cdda5ee
* **ui:** ajouter les fiches d'aide « Détails » sur les étapes d'exercice b80b46b


### Bug Fixes

* **assets:** disambiguate controles formulaire download names 8f0b9c6
* **assets:** remap Google Drive download links 59a1209
* **excel:** aligner le libellé de niveau sur le niveau de chaque exercice 360483f
* **excel:** clarifier l'exercice formulaire de saisie et retirer l'annexe inadaptée 7420314
* **excel:** clarifier les étapes et critères des exercices de mise en forme 3 à 6 ad874bf
* **excel:** corriger description de l'exercice excel-ex-001 50fe77f
* **excel:** corriger description de l'exercice excel-ex-002 3c828d9
* **excel:** corriger description de l'exercice excel-ex-003 92c242f
* **excel:** corriger description de l'exercice excel-ex-004 2e6f7c8
* **excel:** corriger description de l'exercice excel-ex-005 872f553
* **excel:** corriger description de l'exercice excel-ex-018 b5bb6b5
* **excel:** corriger description de l'exercice excel-ex-020 40b1c16
* **excel:** corriger description de l'exercice excel-ex-021 93b482b
* **excel:** corriger description de l'exercice excel-ex-022 ed75433
* **excel:** corriger description de l'exercice excel-ex-024 72b57e0
* **excel:** corriger description de l'exercice excel-ex-025 4738586
* **excel:** corriger description de l'exercice excel-ex-026 e8ad145
* **excel:** corriger description de l'exercice excel-ex-027 7f3e9b9
* **excel:** corriger description de l'exercice excel-ex-028 7ec2909
* **excel:** corriger description de l'exercice excel-ex-036 98e5ece
* **excel:** corriger description de l'exercice excel-ex-037 b8ca700
* **excel:** corriger description de l'exercice excel-ex-038 0a80c43
* **excel:** corriger description de l'exercice excel-ex-089 0ed205d
* **excel:** corriger description de l'exercice excel-ex-090 503fc49
* **excel:** corriger description de l'exercice excel-ex-091 88721a2
* **excel:** corriger description de l'exercice excel-ex-092 3838dea
* **excel:** corriger description de l'exercice excel-ex-093 fbeb0a9
* **excel:** corriger description de l'exercice excel-ex-094 99f43bf
* **excel:** corriger description de l'exercice excel-ex-102 623d026
* **excel:** corriger description de l'exercice excel-ex-117 97a4b5c
* **excel:** corriger description de l'exercice excel-ex-118 c33c81c
* **excel:** corriger description de l'exercice excel-ex-119 d1f1614
* **excel:** corriger description de l'exercice excel-ex-135 e9b49ac
* **excel:** corriger description de l'exercice excel-ex-136 7f84f4a
* **excel:** corriger description de l'exercice excel-ex-137 13eefb6
* **excel:** corriger description de l'exercice excel-ex-138 c7fffd8
* **excel:** corriger description de l'exercice excel-ex-139 e8766c5
* **excel:** corriger description de l'exercice excel-ex-140 b8c7eb0
* **excel:** corriger description de l'exercice excel-ex-142 4976888
* **excel:** corriger description de l'exercice excel-ex-143 f396f11
* **excel:** corriger description de l'exercice excel-ex-144 f56cf14
* **excel:** corriger description de l'exercice excel-ex-145 4153636
* **excel:** corriger description de l'exercice excel-ex-147 056a766
* **excel:** corriger description de l'exercice excel-ex-148 904d829
* **excel:** corriger description de l'exercice excel-ex-149 ca3cde7
* **excel:** corriger description de l'exercice excel-ex-150 1fd200e
* **excel:** corriger description de l'exercice excel-ex-151 032061d
* **excel:** corriger description de l'exercice excel-ex-152 9a82ba3
* **excel:** corriger description de l'exercice excel-ex-155 488ec3e
* **excel:** corriger description de l'exercice excel-ex-172 ed39434
* **excel:** corriger description de l'exercice excel-ex-173 1c03ac8
* **excel:** corriger description de l'exercice excel-ex-174 e2a000b
* **excel:** corriger description de l'exercice excel-ex-183 13db86b
* **excel:** corriger description de l'exercice excel-ex-188 cd4bfd8
* **excel:** corriger description de l'exercice excel-ex-189 0fd4967
* **excel:** corriger description de l'exercice excel-ex-190 b49f7cc
* **excel:** corriger description de l'exercice excel-ex-195 b6dc2fe
* **excel:** corriger description de l'exercice excel-ex-209 e0f87cd
* **excel:** corriger description de l'exercice excel-ex-221 7f5ecff
* **excel:** corriger description de l'exercice excel-ex-222 d1039a6
* **excel:** corriger description de l'exercice excel-ex-223 b4a1925
* **excel:** corriger description de l'exercice excel-ex-224 dcf3bd9
* **excel:** corriger description de l'exercice excel-ex-225 99776ee
* **excel:** corriger description de l'exercice excel-ex-227 70efac3
* **excel:** corriger description de l'exercice excel-ex-228 780062b
* **excel:** corriger description de l'exercice excel-ex-229 5a46ead
* **excel:** corriger description de l'exercice excel-ex-230 c341cbe
* **excel:** corriger description de l'exercice excel-ex-231 342b185
* **excel:** corriger description de l'exercice excel-ex-232 96e57e9
* **excel:** corriger description de l'exercice excel-ex-233 f5ebdd9
* **excel:** corriger description de l'exercice excel-ex-234 99cda5f
* **excel:** corriger description de l'exercice excel-ex-235 7a75603
* **excel:** corriger description de l'exercice excel-ex-236 f4bc0cd
* **excel:** corriger description et images énoncé et résultat de l'exercice excel-ex-122 2d3b2e2
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-046 f0869be
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-073 80d2a8a
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-079 5956c71
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-121 06ce129
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-158 3188045
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-159 1f6d39f
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-180 fe462c8
* **excel:** corriger images énoncé et résultat de l'exercice excel-ex-181 6a58561
* **excel:** corriger les fichiers et étapes des exercices insertion de cellules et sélection non contiguë 62b09bd
* **excel:** corriger titre et description de l'exercice excel-ex-023 aad370f
* **excel:** corriger titre et description de l'exercice excel-ex-055 75efc96
* **excel:** corriger titre et description de l'exercice excel-ex-056 cf880b1
* **excel:** corriger titre et description de l'exercice excel-ex-095 48118ae
* **excel:** corriger titre et description de l'exercice excel-ex-098 1adf9aa
* **excel:** corriger titre et description de l'exercice excel-ex-100 0c5b1b5
* **excel:** corriger titre et description de l'exercice excel-ex-101 e659369
* **excel:** corriger titre et description de l'exercice excel-ex-103 bd52409
* **excel:** corriger titre et description de l'exercice excel-ex-104 4f67e76
* **excel:** corriger titre et description de l'exercice excel-ex-105 7dc9854
* **excel:** corriger titre et description de l'exercice excel-ex-106 953530a
* **excel:** corriger titre et description de l'exercice excel-ex-107 6dd90be
* **excel:** corriger titre et description de l'exercice excel-ex-108 a2540d6
* **excel:** corriger titre et description de l'exercice excel-ex-109 a87813a
* **excel:** corriger titre et description de l'exercice excel-ex-110 8bcd7db
* **excel:** corriger titre et description de l'exercice excel-ex-111 62351c6
* **excel:** corriger titre et description de l'exercice excel-ex-112 732930a
* **excel:** corriger titre et description de l'exercice excel-ex-113 ae25461
* **excel:** corriger titre et description de l'exercice excel-ex-114 a22ab7c
* **excel:** corriger titre et description de l'exercice excel-ex-115 f5d0406
* **excel:** corriger titre et description de l'exercice excel-ex-116 44c23b0
* **excel:** corriger titre et description de l'exercice excel-ex-120 1655b1b
* **excel:** corriger titre et description de l'exercice excel-ex-124 93596e1
* **excel:** corriger titre et description de l'exercice excel-ex-125 4f122fc
* **excel:** corriger titre et description de l'exercice excel-ex-141 eaecc66
* **excel:** corriger titre et description de l'exercice excel-ex-146 364f0f5
* **excel:** corriger titre et description de l'exercice excel-ex-156 c474c74
* **excel:** corriger titre et description de l'exercice excel-ex-161 c92a35b
* **excel:** corriger titre et description de l'exercice excel-ex-162 99f2e7c
* **excel:** corriger titre et description de l'exercice excel-ex-171 2dd3c79
* **excel:** corriger titre et description de l'exercice excel-ex-175 a98be06
* **excel:** corriger titre et description de l'exercice excel-ex-184 37608d8
* **excel:** corriger titre et description de l'exercice excel-ex-185 2d45b45
* **excel:** corriger titre et description de l'exercice excel-ex-186 0bd670d
* **excel:** corriger titre et description de l'exercice excel-ex-187 7c608a8
* **excel:** corriger titre et description de l'exercice excel-ex-200 302ef39
* **excel:** corriger titre et description de l'exercice excel-ex-201 6caa5ba
* **excel:** corriger titre et description de l'exercice excel-ex-202 c2f4db8
* **excel:** corriger titre et description de l'exercice excel-ex-203 98c7c92
* **excel:** corriger titre et description de l'exercice excel-ex-204 333eb7a
* **excel:** corriger titre et description de l'exercice excel-ex-205 ca7a21b
* **excel:** corriger titre et description de l'exercice excel-ex-206 91c3dfd
* **excel:** corriger titre et description de l'exercice excel-ex-207 b71d809
* **excel:** corriger titre et description de l'exercice excel-ex-208 bfddf70
* **excel:** corriger titre et description de l'exercice excel-ex-210 66d904e
* **excel:** corriger titre et description de l'exercice excel-ex-211 2f52ed7
* **excel:** corriger titre et description de l'exercice excel-ex-214 5f401c4
* **excel:** corriger titre et description de l'exercice excel-ex-216 56df216
* **excel:** corriger titre et description de l'exercice excel-ex-217 3413c11
* **excel:** corriger titre et description de l'exercice excel-ex-220 12c8efb
* **excel:** corriger titre et description de l'exercice excel-ex-226 d757ef8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-096 b62e769
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-099 56cc1e0
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-157 8a59230
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-160 bcd33f2
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-176 54f8715
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-177 f3617f6
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-178 3fcf9e9
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-179 b1899dd
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-182 72472bb
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-212 cdf8b03
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-213 44c8bf8
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-215 4c6a567
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-218 89f9ba4
* **excel:** corriger titre, description et images énoncé et résultat de l'exercice excel-ex-219 ff2d044
* **excel:** réécrire d'après la source les instructions génériques de 35 exercices et corriger 4 fichiers liés 2dc97ee
* **excel:** relier chaque série de saisie à son image avec des onglets ad05de9
* **excel:** relier l'étape bouton formulaire à sa fiche d'aide 477ef5d
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie du tableau simple f8e4a04
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie et mise en couleur 2fb66e4
* **excel:** retirer les fichiers inadaptés et détailler les étapes des exercices de mise en forme 172b1db
* **excel:** retirer les fichiers inadaptés et réécrire les étapes des exercices de sélection 0871cd6
* **exercises:** apply coherence revision for Excel and PowerPoint ece0a7b
* **exercises:** interpret enonces without forcing downloads 175b928
* **exercises:** restore missing download assets for ex-043 ex-098 ex-115 and excel-ex-169 840f366
* **exercises:** restore missing expected visuals and add integrity tests d910948
* **feedback:** accents, cas du fichier existant et options côte à côte avec icônes 88d24f1
* **feedback:** consignes d'enregistrement pas à pas pour débutants e374797
* **powerpoint:** aligner assets et consignes sur les sources clic-formation 53003aa
* **powerpoint:** démarrer ex-001 sur PPT vierge sans fichier de travail 74f729d
* **ui:** afficher les titres d'étape sur une seule ligne 3c1130b
* **ui:** appliquer la typographie française autour des deux-points 6eacbe4
* **viewer:** ameliorer bouton Dezoomer et retablir le pan a la main 155b4c8
* **viewer:** legende au-dessus, bouton Dezoomer et libelles de telechargement edcd708
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-053 7a1e55e
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-145 bf329ca
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-146 41283c9
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-150 c75b58c
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-203 4abfbc8
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-205 499fd75
* **word:** ajouter les fichiers fournis par la source à l'exercice ex-211 16b6b42
* **word:** aligner le libellé de niveau sur le niveau de chaque exercice f91d5c1
* **word:** corriger description de l'exercice ex-212 ce8e4f8
* **word:** corriger description de l'exercice ex-213 8a2ca2e
* **word:** corriger images énoncé et résultat de l'exercice ex-040 7e282bd
* **word:** corriger images énoncé et résultat de l'exercice ex-096 6a28440
* **word:** corriger images énoncé et résultat de l'exercice ex-131 bf5dcd3
* **word:** corriger images énoncé et résultat de l'exercice ex-153 fd89808
* **word:** corriger images énoncé et résultat de l'exercice ex-154 19526fa
* **word:** corriger images énoncé et résultat de l'exercice ex-155 77993d3
* **word:** corriger images énoncé et résultat de l'exercice ex-156 055118f
* **word:** corriger images énoncé et résultat de l'exercice ex-157 d09f364
* **word:** corriger images énoncé et résultat de l'exercice ex-160 293068d
* **word:** corriger images énoncé et résultat de l'exercice ex-163 102bb68
* **word:** corriger images énoncé et résultat de l'exercice ex-165 fbc179a
* **word:** corriger images énoncé et résultat de l'exercice ex-166 7e05595
* **word:** corriger images énoncé et résultat de l'exercice ex-168 fa0d2f2
* **word:** corriger titre et description de l'exercice ex-193 06ac4d6
* **word:** détaille les étapes de l'exercice Gérer les documents 1 0f48363
* **word:** reconstituer les consignes tronquées de 38 exercices et réécrire leurs critères en compétences 2c1881e
* **word:** réécrire d'après la source les instructions génériques de 27 exercices 3988995
* **word:** réécrire les étapes et critères de l'exercice mise en forme d'un courrier 3526185
* **word:** remettre dans les étapes les consignes rangées dans les critères de 47 exercices et réécrire les critères en compétences 15137df
* **word:** séparer consignes et critères de réussite de l'exercice raccourci clavier bd046a6
* **word:** séparer consignes et critères de réussite des exercices aligner du texte et paragraphes 160ef84

## [1.40.0](///compare/v0.1.27...v1.40.0) (2026-10-23)


### Features

* **assets:** servir les telechargements depuis GitHub Pages 211612e
* **pages:** ajouter l'apercu local du site sous /Ateliers-Bureautique 4973495
* **releases:** vue utilisateur compacte et alias do rel cdda5ee
* **ui:** ajouter les fiches d'aide « Détails » sur les étapes d'exercice b80b46b


### Bug Fixes

* **assets:** disambiguate controles formulaire download names 8f0b9c6
* **assets:** remap Google Drive download links 59a1209
* **excel:** clarifier l'exercice formulaire de saisie et retirer l'annexe inadaptée 7420314
* **excel:** clarifier les étapes et critères des exercices de mise en forme 3 à 6 ad874bf
* **excel:** corriger les fichiers et étapes des exercices insertion de cellules et sélection non contiguë 62b09bd
* **excel:** relier chaque série de saisie à son image avec des onglets ad05de9
* **excel:** relier l'étape bouton formulaire à sa fiche d'aide 477ef5d
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie du tableau simple f8e4a04
* **excel:** retirer le fichier inadapté et détailler les étapes de saisie et mise en couleur 2fb66e4
* **excel:** retirer les fichiers inadaptés et détailler les étapes des exercices de mise en forme 172b1db
* **excel:** retirer les fichiers inadaptés et réécrire les étapes des exercices de sélection 0871cd6
* **exercises:** apply coherence revision for Excel and PowerPoint ece0a7b
* **exercises:** interpret enonces without forcing downloads 175b928
* **exercises:** restore missing download assets for ex-043 ex-098 ex-115 and excel-ex-169 840f366
* **exercises:** restore missing expected visuals and add integrity tests d910948
* **feedback:** accents, cas du fichier existant et options côte à côte avec icônes 88d24f1
* **feedback:** consignes d'enregistrement pas à pas pour débutants e374797
* **powerpoint:** aligner assets et consignes sur les sources clic-formation 53003aa
* **powerpoint:** démarrer ex-001 sur PPT vierge sans fichier de travail 74f729d
* **ui:** afficher les titres d'étape sur une seule ligne 3c1130b
* **ui:** appliquer la typographie française autour des deux-points 6eacbe4
* **viewer:** ameliorer bouton Dezoomer et retablir le pan a la main 155b4c8
* **viewer:** legende au-dessus, bouton Dezoomer et libelles de telechargement edcd708
* **word:** détaille les étapes de l'exercice Gérer les documents 1 0f48363
* **word:** réécrire les étapes et critères de l'exercice mise en forme d'un courrier 3526185
* **word:** séparer consignes et critères de réussite de l'exercice raccourci clavier bd046a6
* **word:** séparer consignes et critères de réussite des exercices aligner du texte et paragraphes 160ef84

## [1.39.0](///compare/v0.1.27...v1.39.0) (2026-10-23)


### Features

* **assets:** servir les telechargements depuis GitHub Pages 211612e
* **pages:** ajouter l'apercu local du site sous /Ateliers-Bureautique 4973495
* **releases:** vue utilisateur compacte et alias do rel cdda5ee


### Bug Fixes

* **assets:** disambiguate controles formulaire download names 8f0b9c6
* **assets:** remap Google Drive download links 59a1209
* **exercises:** apply coherence revision for Excel and PowerPoint ece0a7b
* **exercises:** interpret enonces without forcing downloads 175b928
* **exercises:** restore missing download assets for ex-043 ex-098 ex-115 and excel-ex-169 840f366
* **exercises:** restore missing expected visuals and add integrity tests d910948
* **feedback:** accents, cas du fichier existant et options côte à côte avec icônes 88d24f1
* **feedback:** consignes d'enregistrement pas à pas pour débutants e374797
* **powerpoint:** aligner assets et consignes sur les sources clic-formation 53003aa
* **powerpoint:** démarrer ex-001 sur PPT vierge sans fichier de travail 74f729d
* **ui:** afficher les titres d'étape sur une seule ligne 3c1130b
* **ui:** appliquer la typographie française autour des deux-points 6eacbe4
* **viewer:** ameliorer bouton Dezoomer et retablir le pan a la main 155b4c8
* **viewer:** legende au-dessus, bouton Dezoomer et libelles de telechargement edcd708
* **word:** détaille les étapes de l'exercice Gérer les documents 1 0f48363
* **word:** réécrire les étapes et critères de l'exercice mise en forme d'un courrier 3526185
* **word:** séparer consignes et critères de réussite de l'exercice raccourci clavier bd046a6
* **word:** séparer consignes et critères de réussite des exercices aligner du texte et paragraphes 160ef84

## [1.38.0](///compare/v0.1.27...v1.38.0) (2026-10-15)


### Features

* **assets:** servir les telechargements depuis GitHub Pages 211612e
* **pages:** ajouter l'apercu local du site sous /Ateliers-Bureautique 4973495
* **releases:** vue utilisateur compacte et alias do rel cdda5ee


### Bug Fixes

* **assets:** disambiguate controles formulaire download names 8f0b9c6
* **assets:** remap Google Drive download links 59a1209
* **exercises:** apply coherence revision for Excel and PowerPoint ece0a7b
* **exercises:** interpret enonces without forcing downloads 175b928
* **exercises:** restore missing download assets for ex-043 ex-098 ex-115 and excel-ex-169 840f366
* **exercises:** restore missing expected visuals and add integrity tests d910948
* **feedback:** accents, cas du fichier existant et options côte à côte avec icônes 88d24f1
* **feedback:** consignes d'enregistrement pas à pas pour débutants e374797
* **powerpoint:** aligner assets et consignes sur les sources clic-formation 53003aa
* **powerpoint:** démarrer ex-001 sur PPT vierge sans fichier de travail 74f729d
* **viewer:** ameliorer bouton Dezoomer et retablir le pan a la main 155b4c8
* **viewer:** legende au-dessus, bouton Dezoomer et libelles de telechargement edcd708
* **word:** détaille les étapes de l'exercice Gérer les documents 1 0f48363

## [1.37.0](///compare/v0.1.27...v1.37.0) (2026-10-15)


### Features

* **assets:** servir les telechargements depuis GitHub Pages 211612e
* **pages:** ajouter l'apercu local du site sous /Ateliers-Bureautique 4973495
* **releases:** vue utilisateur compacte et alias do rel cdda5ee


### Bug Fixes

* **assets:** disambiguate controles formulaire download names 8f0b9c6
* **assets:** remap Google Drive download links 59a1209
* **exercises:** apply coherence revision for Excel and PowerPoint ece0a7b
* **exercises:** interpret enonces without forcing downloads 175b928
* **exercises:** restore missing download assets for ex-043 ex-098 ex-115 and excel-ex-169 840f366
* **exercises:** restore missing expected visuals and add integrity tests d910948
* **feedback:** accents, cas du fichier existant et options côte à côte avec icônes 88d24f1
* **powerpoint:** aligner assets et consignes sur les sources clic-formation 53003aa
* **powerpoint:** démarrer ex-001 sur PPT vierge sans fichier de travail 74f729d
* **viewer:** ameliorer bouton Dezoomer et retablir le pan a la main 155b4c8
* **viewer:** legende au-dessus, bouton Dezoomer et libelles de telechargement edcd708
* **word:** détaille les étapes de l'exercice Gérer les documents 1 0f48363

## [1.36.0](///compare/v0.1.27...v1.36.0) (2026-10-15)


### Features

* **assets:** servir les telechargements depuis GitHub Pages 211612e
* **releases:** vue utilisateur compacte et alias do rel cdda5ee


### Bug Fixes

* **assets:** disambiguate controles formulaire download names 8f0b9c6
* **assets:** remap Google Drive download links 59a1209
* **exercises:** apply coherence revision for Excel and PowerPoint ece0a7b
* **exercises:** interpret enonces without forcing downloads 175b928
* **exercises:** restore missing download assets for ex-043 ex-098 ex-115 and excel-ex-169 840f366
* **exercises:** restore missing expected visuals and add integrity tests d910948
* **powerpoint:** aligner assets et consignes sur les sources clic-formation 53003aa
* **powerpoint:** démarrer ex-001 sur PPT vierge sans fichier de travail 74f729d
* **viewer:** ameliorer bouton Dezoomer et retablir le pan a la main 155b4c8
* **viewer:** legende au-dessus, bouton Dezoomer et libelles de telechargement edcd708
* **word:** détaille les étapes de l'exercice Gérer les documents 1 0f48363

## [1.35.0](///compare/v0.1.27...v1.35.0) (2026-10-09)


### Features

* **assets:** servir les telechargements depuis GitHub Pages 211612e
* **releases:** vue utilisateur compacte et alias do rel cdda5ee


### Bug Fixes

* **assets:** disambiguate controles formulaire download names 8f0b9c6
* **assets:** remap Google Drive download links 59a1209
* **exercises:** apply coherence revision for Excel and PowerPoint ece0a7b
* **exercises:** interpret enonces without forcing downloads 175b928
* **exercises:** restore missing download assets for ex-043 ex-098 ex-115 and excel-ex-169 840f366
* **exercises:** restore missing expected visuals and add integrity tests d910948
* **powerpoint:** aligner assets et consignes sur les sources clic-formation 53003aa
* **powerpoint:** démarrer ex-001 sur PPT vierge sans fichier de travail 74f729d
* **viewer:** ameliorer bouton Dezoomer et retablir le pan a la main 155b4c8
* **viewer:** legende au-dessus, bouton Dezoomer et libelles de telechargement edcd708

## [1.34.0](///compare/v0.1.27...v1.34.0) (2026-10-09)


### Features

* **assets:** servir les telechargements depuis GitHub Pages 211612e
* **releases:** vue utilisateur compacte et alias do rel cdda5ee


### Bug Fixes

* **assets:** disambiguate controles formulaire download names 8f0b9c6
* **assets:** remap Google Drive download links 59a1209
* **exercises:** apply coherence revision for Excel and PowerPoint ece0a7b
* **exercises:** interpret enonces without forcing downloads 175b928
* **exercises:** restore missing download assets for ex-043 ex-098 ex-115 and excel-ex-169 840f366
* **exercises:** restore missing expected visuals and add integrity tests d910948
* **powerpoint:** aligner assets et consignes sur les sources clic-formation 53003aa
* **viewer:** ameliorer bouton Dezoomer et retablir le pan a la main 155b4c8
* **viewer:** legende au-dessus, bouton Dezoomer et libelles de telechargement edcd708

## [1.33.0](///compare/v0.1.27...v1.33.0) (2026-10-08)


### Features

* **assets:** servir les telechargements depuis GitHub Pages 211612e
* **releases:** vue utilisateur compacte et alias do rel cdda5ee


### Bug Fixes

* **assets:** disambiguate controles formulaire download names 8f0b9c6
* **assets:** remap Google Drive download links 59a1209
* **exercises:** apply coherence revision for Excel and PowerPoint ece0a7b
* **exercises:** interpret enonces without forcing downloads 175b928
* **exercises:** restore missing download assets for ex-043 ex-098 ex-115 and excel-ex-169 840f366
* **exercises:** restore missing expected visuals and add integrity tests d910948
* **viewer:** ameliorer bouton Dezoomer et retablir le pan a la main 155b4c8
* **viewer:** legende au-dessus, bouton Dezoomer et libelles de telechargement edcd708

## [1.32.0](///compare/v0.1.27...v1.32.0) (2026-10-08)


### Features

* **assets:** servir les telechargements depuis GitHub Pages 211612e
* **releases:** vue utilisateur compacte et alias do rel cdda5ee


### Bug Fixes

* **assets:** disambiguate controles formulaire download names 8f0b9c6
* **assets:** remap Google Drive download links 59a1209
* **exercises:** apply coherence revision for Excel and PowerPoint ece0a7b
* **exercises:** interpret enonces without forcing downloads 175b928
* **exercises:** restore missing download assets for ex-043 ex-098 ex-115 and excel-ex-169 840f366
* **exercises:** restore missing expected visuals and add integrity tests d910948
* **viewer:** legende au-dessus, bouton Dezoomer et libelles de telechargement edcd708

## [1.31.0](///compare/v0.1.27...v1.31.0) (2026-10-08)


### Features

* **assets:** servir les telechargements depuis GitHub Pages 211612e
* **releases:** vue utilisateur compacte et alias do rel cdda5ee


### Bug Fixes

* **assets:** disambiguate controles formulaire download names 8f0b9c6
* **assets:** remap Google Drive download links 59a1209
* **exercises:** interpret enonces without forcing downloads 175b928
* **exercises:** restore missing download assets for ex-043 ex-098 ex-115 and excel-ex-169 840f366
* **viewer:** legende au-dessus, bouton Dezoomer et libelles de telechargement edcd708

## [1.30.0](///compare/v0.1.27...v1.30.0) (2026-10-08)


### Features

* **assets:** servir les telechargements depuis GitHub Pages 211612e
* **releases:** vue utilisateur compacte et alias do rel cdda5ee


### Bug Fixes

* **assets:** disambiguate controles formulaire download names 8f0b9c6
* **assets:** remap Google Drive download links 59a1209
* **exercises:** interpret enonces without forcing downloads 175b928
* **viewer:** legende au-dessus, bouton Dezoomer et libelles de telechargement edcd708

## [1.29.0](///compare/v0.1.27...v1.29.0) (2026-10-08)


### Features

* **assets:** servir les telechargements depuis GitHub Pages 211612e
* **releases:** vue utilisateur compacte et alias do rel cdda5ee


### Bug Fixes

* **assets:** disambiguate controles formulaire download names 8f0b9c6
* **assets:** remap Google Drive download links 59a1209
* **viewer:** legende au-dessus, bouton Dezoomer et libelles de telechargement edcd708

## [1.28.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.27...v1.28.0) (2026-09-10)


### Features

* **assets:** servir les telechargements depuis GitHub Pages ([211612e](https://github.com/karma-yrb/ateliers-Bureautique/commit/211612e1cc9bb725adcc598da9f40207d329862a))
* **releases:** vue utilisateur compacte et alias do rel ([cdda5ee](https://github.com/karma-yrb/ateliers-Bureautique/commit/cdda5ee5fa7bcacc2200f617162ab907e0f278d0))


### Bug Fixes

* **assets:** disambiguate controles formulaire download names ([8f0b9c6](https://github.com/karma-yrb/ateliers-Bureautique/commit/8f0b9c68ed9f6fe2a206313b388e0daa1a0b9d4f))
* **assets:** remap Google Drive download links ([59a1209](https://github.com/karma-yrb/ateliers-Bureautique/commit/59a120956bfdadeb2a14ebb09348d6b8064d1a89))

## [1.27.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.27...v1.27.0) (2026-09-10)


### Features

* **assets:** servir les telechargements depuis GitHub Pages ([211612e](https://github.com/karma-yrb/ateliers-Bureautique/commit/211612e1cc9bb725adcc598da9f40207d329862a))


### Bug Fixes

* **assets:** disambiguate controles formulaire download names ([8f0b9c6](https://github.com/karma-yrb/ateliers-Bureautique/commit/8f0b9c68ed9f6fe2a206313b388e0daa1a0b9d4f))
* **assets:** remap Google Drive download links ([59a1209](https://github.com/karma-yrb/ateliers-Bureautique/commit/59a120956bfdadeb2a14ebb09348d6b8064d1a89))

### [1.26.1](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.27...v1.26.1) (2026-09-10)


### Bug Fixes

* **assets:** remap Google Drive download links ([59a1209](https://github.com/karma-yrb/ateliers-Bureautique/commit/59a120956bfdadeb2a14ebb09348d6b8064d1a89))

## [1.26.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.7...v1.26.0) (2026-07-16)


### Features

* **assets:** localize exercise source assets ([f09307c](https://github.com/karma-yrb/ateliers-Bureautique/commit/f09307c920e7797db5fc8338e04d78d46ebb02cf))
* **assets:** support public drive download links ([70c3588](https://github.com/karma-yrb/ateliers-Bureautique/commit/70c3588586ee8e23ec444b2bb3235a80d59c9117))
* **availability:** add module and exercise activation overrides ([4efc581](https://github.com/karma-yrb/ateliers-Bureautique/commit/4efc58140c0faab68d850fe8eade10565b192165))
* **connected:** add deployment config, prefer server-backed user folders, and handle local/server progress conflicts ([52fd4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/52fd4f76c81dd68a45eee4534e86f07cbf0495c6))
* **connected:** add explicit local or server folder selection in user setup ([6fad7a2](https://github.com/karma-yrb/ateliers-Bureautique/commit/6fad7a2e1b2240c4bdca278984e9ce44bfd5e9d3))
* **connected:** clarify local and server folder actions in user setup ([12a32f3](https://github.com/karma-yrb/ateliers-Bureautique/commit/12a32f36b6ef6d487b38e7d6ab7791f52e9b61de))
* **connected:** guide local and server folder reuse in user setup ([11f82fe](https://github.com/karma-yrb/ateliers-Bureautique/commit/11f82fef1057f5aa0958b2cb7ed7b35aac726232))
* **core:** add exercise feedback and usability reports ([5db0fdb](https://github.com/karma-yrb/ateliers-Bureautique/commit/5db0fdb394d3f86b4c4be56ded3a40c6dd8d4d45))
* **header:** deplacer l'accueil bureautique dans le header ([50109fc](https://github.com/karma-yrb/ateliers-Bureautique/commit/50109fc5c1e87519350596edead3b0b31eedd139))
* **home:** refine landing page hero and enable PowerPoint ([c8261fb](https://github.com/karma-yrb/ateliers-Bureautique/commit/c8261fb968e333834906cc5978744948210a1d41))
* **images:** integrate previews in exercise blocks ([0a407d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/0a407d0bb96f5dbfa948bd24e6d3b5a8303328ae))
* **modules:** ajouter la mention des sources Clic-formation ([24f247a](https://github.com/karma-yrb/ateliers-Bureautique/commit/24f247a70a0e100efd9c66564bfa4f0e9001e896))
* **modules:** ajouter le bouton accueil bureautique ([97fff79](https://github.com/karma-yrb/ateliers-Bureautique/commit/97fff799a2adb646f44c3f339130d9bcffd375a3))
* **powerpoint:** add powerpoint workshop ([ab2eebb](https://github.com/karma-yrb/ateliers-Bureautique/commit/ab2eebb2c6af3eb244d94b281712e243be6ecd5f))
* **theme:** personnalise l'identite visuelle des modules ([ac7c7b9](https://github.com/karma-yrb/ateliers-Bureautique/commit/ac7c7b931ce1e5856d48ea951eece20fe4b45a9d))


### Bug Fixes

* **assets:** utiliser les liens en ligne des exercices ([93a8c9d](https://github.com/karma-yrb/ateliers-Bureautique/commit/93a8c9d12308d2a3251b2cab72590117cf4777bf))
* **core:** respect explicit empty image lists ([92ac359](https://github.com/karma-yrb/ateliers-Bureautique/commit/92ac359cc8c06b70c197f34edfaed93fc0349625))
* **deploy:** publish powerpoint page ([03f45c0](https://github.com/karma-yrb/ateliers-Bureautique/commit/03f45c09f46a823c104f519ea9df4f4baea95d43))
* **excel-ex-001:** add explicit captions for each result image ([3411f6e](https://github.com/karma-yrb/ateliers-Bureautique/commit/3411f6e29b035e84313dc719e608e1953eb58e36))
* **excel-ex-011:** harmonize steps into a single coherent list ([60bcc2f](https://github.com/karma-yrb/ateliers-Bureautique/commit/60bcc2f76859f8af8ac326a2a06355193a87cb6d))
* **excel-ex-016:** rewrite instructions to be clear and digestible ([1b82778](https://github.com/karma-yrb/ateliers-Bureautique/commit/1b82778c414b31062d3989599becc978340a53d7))
* **excel-ex-022:** add explicit decompression step and clearer workflow ([a1cac39](https://github.com/karma-yrb/ateliers-Bureautique/commit/a1cac3915940045e8816b16c5cc989f8761f4527))
* **excel-ex-026:** reorder workflow and end with icon insertion ([d185a1b](https://github.com/karma-yrb/ateliers-Bureautique/commit/d185a1b36e4a56734ec367bdd1cb7e91b4afcc90))
* **excel-ex-031:** rewrite unclear mixed text into actionable steps ([25b03d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/25b03d0c0dda624e16ebafc40837785c42625d43))
* **excel-ex-032:** clarify coccinelle and Louis Braille image insertion ([e6e5e4d](https://github.com/karma-yrb/ateliers-Bureautique/commit/e6e5e4d2ed103e0046f21286540acf7d02b60b6c))
* **excel-ex-033:** remove repeated decompression wording ([30023ed](https://github.com/karma-yrb/ateliers-Bureautique/commit/30023ed0845dffcec67b08606629d115654f0483))
* **excel-ex-037:** remove enonce image and normalize download link roles ([8a9880e](https://github.com/karma-yrb/ateliers-Bureautique/commit/8a9880e52d9b749cb82796f5f2247f4ab3715e69))
* **excel:** corriger les enonces critiques ([ac00736](https://github.com/karma-yrb/ateliers-Bureautique/commit/ac00736319c6f8f68b2e45fed15d0e31e266a479))
* **feedback:** align selected toggle colors ([8fe8295](https://github.com/karma-yrb/ateliers-Bureautique/commit/8fe8295b414b6bf58e1a1c5d38fc57845e8b898b))
* **header:** corriger le lien accueil bureautique ([e2aa251](https://github.com/karma-yrb/ateliers-Bureautique/commit/e2aa251be1b84b0b52e13eecef95bf44237923a9))
* **header:** corriger le retour vers l'accueil publie ([565a4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/565a4f74b9aab66da0ae191b3515e5333636bd74))
* **home:** disable powerpoint access ([c359c1f](https://github.com/karma-yrb/ateliers-Bureautique/commit/c359c1f86b4ba7a688fa169930b693c4a5858e15))
* **home:** hide powerpoint access ([aeb54f6](https://github.com/karma-yrb/ateliers-Bureautique/commit/aeb54f60d9599ad7643235f7cea843e4cae0703a))
* **homepage:** display global version badge ([8c35d9d](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c35d9deb38d8e6e737100df2260c6183d5d5e39))
* **home:** reactivate powerpoint access ([8c231a8](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c231a8df9d2690029e740b179d387b3c0ffa846))
* **home:** reduce disabled powerpoint opacity ([9f2255c](https://github.com/karma-yrb/ateliers-Bureautique/commit/9f2255ce946681515b2b7f804f656ca9b6e50cff))
* **modal:** unifie et simplifie la fin d'exercice ([334ba1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/334ba1e21d02ae259f897270a69ed5913c443201))
* **modules:** link version badge to releases ([4fab6ec](https://github.com/karma-yrb/ateliers-Bureautique/commit/4fab6ec72335fc7ef822b926fe3e33bc0d527f83))
* **modules:** link version badge to releases ([21fee96](https://github.com/karma-yrb/ateliers-Bureautique/commit/21fee96aee15ab353af4aed957768654408c226f))
* **modules:** persist release badge links ([d91b501](https://github.com/karma-yrb/ateliers-Bureautique/commit/d91b501802b2aad436cff05cbddb7c293ac2a592))
* **modules:** restaurer le bouton accueil bureautique ([6baae3c](https://github.com/karma-yrb/ateliers-Bureautique/commit/6baae3c0cdbc50310dbb4cb876d3c6abe997c9cd))
* **powerpoint:** align statement and result visuals in structured exercise data ([dfd3113](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd311327e2937e75e0731b8579dedb15ac66172))
* **release:** run root npm commands through cmd on windows ([3adb0f9](https://github.com/karma-yrb/ateliers-Bureautique/commit/3adb0f97055fe2656d741b4f5313f1cb01e694d1))
* **release:** support npm invocation on windows ([3fd0b20](https://github.com/karma-yrb/ateliers-Bureautique/commit/3fd0b20a544be9f0dc2cce6c58da1e950ea20b7d))
* **repo:** nettoie le backup et fiabilise le test html ([f3c1040](https://github.com/karma-yrb/ateliers-Bureautique/commit/f3c1040033d304bc63b5b9590a384efc8c727764))
* **runtime:** corrige navigation descriptions et noms de telechargement ([fad074d](https://github.com/karma-yrb/ateliers-Bureautique/commit/fad074d5cc7eae944ab8d64e46134f199e484d6e))
* **ui:** corrige l icone du selecteur de dossier ([318113a](https://github.com/karma-yrb/ateliers-Bureautique/commit/318113a7cc5a1f1ec4f305ff471f33572290f8c8))
* **ui:** corrige les icones du menu utilisateur ([2051715](https://github.com/karma-yrb/ateliers-Bureautique/commit/2051715c9d252ce88a39f45fd213b0345b70ad75))
* **user-setup:** clarify account picker label ([e45fb8e](https://github.com/karma-yrb/ateliers-Bureautique/commit/e45fb8e7aaf948ba54d91ee8d6baceb67fdbcb8f))
* **ux:** affichage nom, étape lancement et reset section Préparer l'exercice ([cb59d55](https://github.com/karma-yrb/ateliers-Bureautique/commit/cb59d551856a72978c85759630695b28e9afc17d))
* **word-ex-032:** add missing source zip ([dfd15e0](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd15e09c68d52a5e74ac746d17a2390d647cc29))
* **word-ex-033:** clarifie description et etapes ([25a0c9c](https://github.com/karma-yrb/ateliers-Bureautique/commit/25a0c9c149006a31657706ea2effaca8f242ec44))
* **word-ex-073:** add missing logo download ([5dabe5b](https://github.com/karma-yrb/ateliers-Bureautique/commit/5dabe5b2bf78aa1120782d7c482b8401370586ba))
* **word-mise-en-colonne:** corrige le rendu et enrichit les consignes ([6dedbf9](https://github.com/karma-yrb/ateliers-Bureautique/commit/6dedbf97b578e2ead0b9a00372c26cf035045df4))
* **word:** add missing image download ([9d019c7](https://github.com/karma-yrb/ateliers-Bureautique/commit/9d019c78392b41dc4c0c4370ab5c1bed1d111fc3))
* **word:** add missing image download ([dacf1cd](https://github.com/karma-yrb/ateliers-Bureautique/commit/dacf1cdf3b6baf6bfaf97af4f3115920c8e8dc75))
* **word:** add missing image download ([9535151](https://github.com/karma-yrb/ateliers-Bureautique/commit/9535151b4abf43afa3d4c34b51cfab3942558db4))
* **word:** add missing image download ([84472c9](https://github.com/karma-yrb/ateliers-Bureautique/commit/84472c92e010b32a7fef5cbe73856fdfdb327440))
* **word:** add missing image download ([8d1b1d4](https://github.com/karma-yrb/ateliers-Bureautique/commit/8d1b1d4d2052433574a2982bbe0d4598add28393))
* **word:** add missing image download for ex-081 ([2371bb2](https://github.com/karma-yrb/ateliers-Bureautique/commit/2371bb2f3a252fe6c457da714915cc28747c0f96))
* **word:** add missing secondary resource ([fb3f145](https://github.com/karma-yrb/ateliers-Bureautique/commit/fb3f1455fd18b5e13c93e134029ab1323bbea8f9))
* **word:** add missing secondary resource ([907b33f](https://github.com/karma-yrb/ateliers-Bureautique/commit/907b33f87bf1b66efec42f4d4462b0f83d1cb7d5))
* **word:** add missing secondary resource ([249b667](https://github.com/karma-yrb/ateliers-Bureautique/commit/249b667d194b895cc8645ec14c4c3e90655fbe8d))
* **word:** add missing secondary resource ([1fed0c3](https://github.com/karma-yrb/ateliers-Bureautique/commit/1fed0c3faece2969961b3a385a494a0a01e55608))
* **word:** add missing secondary resource ([5fef045](https://github.com/karma-yrb/ateliers-Bureautique/commit/5fef0451074d970169a8219a9855dac3e3c7e91f))
* **word:** add missing secondary resource ([212c72c](https://github.com/karma-yrb/ateliers-Bureautique/commit/212c72c4cf74b9d149eb3f709d18bf24d4693404))
* **word:** add missing secondary resource ([5e32189](https://github.com/karma-yrb/ateliers-Bureautique/commit/5e3218978b58a63f540e0fe50dd7d5348615c9f8))
* **word:** add missing secondary resource ([da87c1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/da87c1e7dee51e69dd2f92e072108ade1f932d0f))
* **word:** ajuste les descriptions et etapes d'exercices ([9d2fa0b](https://github.com/karma-yrb/ateliers-Bureautique/commit/9d2fa0b9e238675f566e2860222188e9244a8430))
* **word:** keep only zip resource for ex-043 ([039bbb1](https://github.com/karma-yrb/ateliers-Bureautique/commit/039bbb197a4a485b62adaa6efe6428d852f1c81d))
* **word:** refine font setup instructions for ex-039 ([a54bbc4](https://github.com/karma-yrb/ateliers-Bureautique/commit/a54bbc4095c8eef4924cbb0b7613560883fbf7b4))
* **word:** remove invalid workfile for ex-047 ([243ca95](https://github.com/karma-yrb/ateliers-Bureautique/commit/243ca95a2767ee6b8d918501fd0d559cfe16a35d))
* **word:** remove invalid workfile for ex-076 ([10c9c04](https://github.com/karma-yrb/ateliers-Bureautique/commit/10c9c046613554675fcb37cc2716497bf6a60c74))
* **word:** remove invalid workfile link ([ef8e8ea](https://github.com/karma-yrb/ateliers-Bureautique/commit/ef8e8eabf5486d0822309cda60e5b60bc7bcdab1))
* **word:** remove invalid workfile link ([5b08394](https://github.com/karma-yrb/ateliers-Bureautique/commit/5b083940d23a311d8917e528d182e9dcf603598e))
* **word:** remove invalid workfile link ([7185ee8](https://github.com/karma-yrb/ateliers-Bureautique/commit/7185ee874d8d5edfbfc49559d9b1daceca6d6cc8))
* **word:** remove invalid workfile links ([ba2c48e](https://github.com/karma-yrb/ateliers-Bureautique/commit/ba2c48e89989ab3d5931bfdfa329853e06f5d58c))
* **word:** remove invalid workfile links ([bd263d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/bd263d0e588bc7cf899e1b22727de42df0147a7e))
* **word:** remove invalid workfile links ([57f244b](https://github.com/karma-yrb/ateliers-Bureautique/commit/57f244bedb580eda1404ae9744cf423719f75a29))
* **word:** remove invalid workfile links ([42150a1](https://github.com/karma-yrb/ateliers-Bureautique/commit/42150a1c7e04180ea9710404f97723c8e5f83936))
* **word:** remove redundant workfile download mentions ([8ad87b9](https://github.com/karma-yrb/ateliers-Bureautique/commit/8ad87b98bb7e72aee0b08355a7c3265844f93394))
* **word:** repair broken instructions for ex-039 ([2b17558](https://github.com/karma-yrb/ateliers-Bureautique/commit/2b175588d11fab2e95650ce7116ee19a01d78503))
* **word:** repair ex-039 encoding-safe font install step ([3c187ef](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c187ef613ce3e9dc44a5af2b8ae7f6a8470e5ac))
* **word:** repair misencoded completion icon ([3c3b0d3](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c3b0d3442fdba11927e2a96147444911f1e6f35))
* **word:** replace invalid workfile with download resource ([0fa1067](https://github.com/karma-yrb/ateliers-Bureautique/commit/0fa106764f548f0b91b3a99573d10977d07b110b))
* **word:** replace invalid workfile with download resource ([6db5aa4](https://github.com/karma-yrb/ateliers-Bureautique/commit/6db5aa42f3cbcb01c23395c79f7bc48a052d42f0))
* **word:** replace repeated intro with default Word start steps for ex-076 ([af58b71](https://github.com/karma-yrb/ateliers-Bureautique/commit/af58b7193643980dc441fa3e5bc5a47f7115f862))
* **word:** restore proper accents in ex-039 font instructions ([4b90a4b](https://github.com/karma-yrb/ateliers-Bureautique/commit/4b90a4bb1c9c0a96105a7804a8382683fd55c1e9))
* **word:** restore proper accents in ex-063 intro step ([f13bd79](https://github.com/karma-yrb/ateliers-Bureautique/commit/f13bd79c5f368f0236b2f1f232c52d675388b93d))
* **word:** restore proper accents in ex-076 setup steps ([b6a9bbf](https://github.com/karma-yrb/ateliers-Bureautique/commit/b6a9bbf1f5e11519f21c8cdcfedd3f1d4394ae6e))
* **word:** set explicit single download label for ex-043 ([4823acb](https://github.com/karma-yrb/ateliers-Bureautique/commit/4823acb1256b9a9bce84883e4a1a3c9d4d84ef9f))
* **workfile:** hide unusable open file button ([507a385](https://github.com/karma-yrb/ateliers-Bureautique/commit/507a3851b8d619e52429c401824ba82b0285bbbc))

## [1.25.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.7...v1.25.0) (2026-07-16)


### Features

* **assets:** localize exercise source assets ([f09307c](https://github.com/karma-yrb/ateliers-Bureautique/commit/f09307c920e7797db5fc8338e04d78d46ebb02cf))
* **assets:** support public drive download links ([70c3588](https://github.com/karma-yrb/ateliers-Bureautique/commit/70c3588586ee8e23ec444b2bb3235a80d59c9117))
* **availability:** add module and exercise activation overrides ([4efc581](https://github.com/karma-yrb/ateliers-Bureautique/commit/4efc58140c0faab68d850fe8eade10565b192165))
* **connected:** add deployment config, prefer server-backed user folders, and handle local/server progress conflicts ([52fd4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/52fd4f76c81dd68a45eee4534e86f07cbf0495c6))
* **connected:** add explicit local or server folder selection in user setup ([6fad7a2](https://github.com/karma-yrb/ateliers-Bureautique/commit/6fad7a2e1b2240c4bdca278984e9ce44bfd5e9d3))
* **connected:** clarify local and server folder actions in user setup ([12a32f3](https://github.com/karma-yrb/ateliers-Bureautique/commit/12a32f36b6ef6d487b38e7d6ab7791f52e9b61de))
* **connected:** guide local and server folder reuse in user setup ([11f82fe](https://github.com/karma-yrb/ateliers-Bureautique/commit/11f82fef1057f5aa0958b2cb7ed7b35aac726232))
* **core:** add exercise feedback and usability reports ([5db0fdb](https://github.com/karma-yrb/ateliers-Bureautique/commit/5db0fdb394d3f86b4c4be56ded3a40c6dd8d4d45))
* **header:** deplacer l'accueil bureautique dans le header ([50109fc](https://github.com/karma-yrb/ateliers-Bureautique/commit/50109fc5c1e87519350596edead3b0b31eedd139))
* **home:** refine landing page hero and enable PowerPoint ([c8261fb](https://github.com/karma-yrb/ateliers-Bureautique/commit/c8261fb968e333834906cc5978744948210a1d41))
* **images:** integrate previews in exercise blocks ([0a407d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/0a407d0bb96f5dbfa948bd24e6d3b5a8303328ae))
* **modules:** ajouter la mention des sources Clic-formation ([24f247a](https://github.com/karma-yrb/ateliers-Bureautique/commit/24f247a70a0e100efd9c66564bfa4f0e9001e896))
* **modules:** ajouter le bouton accueil bureautique ([97fff79](https://github.com/karma-yrb/ateliers-Bureautique/commit/97fff799a2adb646f44c3f339130d9bcffd375a3))
* **powerpoint:** add powerpoint workshop ([ab2eebb](https://github.com/karma-yrb/ateliers-Bureautique/commit/ab2eebb2c6af3eb244d94b281712e243be6ecd5f))
* **theme:** personnalise l'identite visuelle des modules ([ac7c7b9](https://github.com/karma-yrb/ateliers-Bureautique/commit/ac7c7b931ce1e5856d48ea951eece20fe4b45a9d))


### Bug Fixes

* **core:** respect explicit empty image lists ([92ac359](https://github.com/karma-yrb/ateliers-Bureautique/commit/92ac359cc8c06b70c197f34edfaed93fc0349625))
* **deploy:** publish powerpoint page ([03f45c0](https://github.com/karma-yrb/ateliers-Bureautique/commit/03f45c09f46a823c104f519ea9df4f4baea95d43))
* **excel-ex-001:** add explicit captions for each result image ([3411f6e](https://github.com/karma-yrb/ateliers-Bureautique/commit/3411f6e29b035e84313dc719e608e1953eb58e36))
* **excel-ex-011:** harmonize steps into a single coherent list ([60bcc2f](https://github.com/karma-yrb/ateliers-Bureautique/commit/60bcc2f76859f8af8ac326a2a06355193a87cb6d))
* **excel-ex-016:** rewrite instructions to be clear and digestible ([1b82778](https://github.com/karma-yrb/ateliers-Bureautique/commit/1b82778c414b31062d3989599becc978340a53d7))
* **excel-ex-022:** add explicit decompression step and clearer workflow ([a1cac39](https://github.com/karma-yrb/ateliers-Bureautique/commit/a1cac3915940045e8816b16c5cc989f8761f4527))
* **excel-ex-026:** reorder workflow and end with icon insertion ([d185a1b](https://github.com/karma-yrb/ateliers-Bureautique/commit/d185a1b36e4a56734ec367bdd1cb7e91b4afcc90))
* **excel-ex-031:** rewrite unclear mixed text into actionable steps ([25b03d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/25b03d0c0dda624e16ebafc40837785c42625d43))
* **excel-ex-032:** clarify coccinelle and Louis Braille image insertion ([e6e5e4d](https://github.com/karma-yrb/ateliers-Bureautique/commit/e6e5e4d2ed103e0046f21286540acf7d02b60b6c))
* **excel-ex-033:** remove repeated decompression wording ([30023ed](https://github.com/karma-yrb/ateliers-Bureautique/commit/30023ed0845dffcec67b08606629d115654f0483))
* **excel-ex-037:** remove enonce image and normalize download link roles ([8a9880e](https://github.com/karma-yrb/ateliers-Bureautique/commit/8a9880e52d9b749cb82796f5f2247f4ab3715e69))
* **excel:** corriger les enonces critiques ([ac00736](https://github.com/karma-yrb/ateliers-Bureautique/commit/ac00736319c6f8f68b2e45fed15d0e31e266a479))
* **feedback:** align selected toggle colors ([8fe8295](https://github.com/karma-yrb/ateliers-Bureautique/commit/8fe8295b414b6bf58e1a1c5d38fc57845e8b898b))
* **header:** corriger le lien accueil bureautique ([e2aa251](https://github.com/karma-yrb/ateliers-Bureautique/commit/e2aa251be1b84b0b52e13eecef95bf44237923a9))
* **header:** corriger le retour vers l'accueil publie ([565a4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/565a4f74b9aab66da0ae191b3515e5333636bd74))
* **home:** disable powerpoint access ([c359c1f](https://github.com/karma-yrb/ateliers-Bureautique/commit/c359c1f86b4ba7a688fa169930b693c4a5858e15))
* **home:** hide powerpoint access ([aeb54f6](https://github.com/karma-yrb/ateliers-Bureautique/commit/aeb54f60d9599ad7643235f7cea843e4cae0703a))
* **homepage:** display global version badge ([8c35d9d](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c35d9deb38d8e6e737100df2260c6183d5d5e39))
* **home:** reactivate powerpoint access ([8c231a8](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c231a8df9d2690029e740b179d387b3c0ffa846))
* **home:** reduce disabled powerpoint opacity ([9f2255c](https://github.com/karma-yrb/ateliers-Bureautique/commit/9f2255ce946681515b2b7f804f656ca9b6e50cff))
* **modal:** unifie et simplifie la fin d'exercice ([334ba1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/334ba1e21d02ae259f897270a69ed5913c443201))
* **modules:** link version badge to releases ([4fab6ec](https://github.com/karma-yrb/ateliers-Bureautique/commit/4fab6ec72335fc7ef822b926fe3e33bc0d527f83))
* **modules:** link version badge to releases ([21fee96](https://github.com/karma-yrb/ateliers-Bureautique/commit/21fee96aee15ab353af4aed957768654408c226f))
* **modules:** persist release badge links ([d91b501](https://github.com/karma-yrb/ateliers-Bureautique/commit/d91b501802b2aad436cff05cbddb7c293ac2a592))
* **modules:** restaurer le bouton accueil bureautique ([6baae3c](https://github.com/karma-yrb/ateliers-Bureautique/commit/6baae3c0cdbc50310dbb4cb876d3c6abe997c9cd))
* **powerpoint:** align statement and result visuals in structured exercise data ([dfd3113](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd311327e2937e75e0731b8579dedb15ac66172))
* **release:** run root npm commands through cmd on windows ([3adb0f9](https://github.com/karma-yrb/ateliers-Bureautique/commit/3adb0f97055fe2656d741b4f5313f1cb01e694d1))
* **release:** support npm invocation on windows ([3fd0b20](https://github.com/karma-yrb/ateliers-Bureautique/commit/3fd0b20a544be9f0dc2cce6c58da1e950ea20b7d))
* **repo:** nettoie le backup et fiabilise le test html ([f3c1040](https://github.com/karma-yrb/ateliers-Bureautique/commit/f3c1040033d304bc63b5b9590a384efc8c727764))
* **runtime:** corrige navigation descriptions et noms de telechargement ([fad074d](https://github.com/karma-yrb/ateliers-Bureautique/commit/fad074d5cc7eae944ab8d64e46134f199e484d6e))
* **ui:** corrige l icone du selecteur de dossier ([318113a](https://github.com/karma-yrb/ateliers-Bureautique/commit/318113a7cc5a1f1ec4f305ff471f33572290f8c8))
* **ui:** corrige les icones du menu utilisateur ([2051715](https://github.com/karma-yrb/ateliers-Bureautique/commit/2051715c9d252ce88a39f45fd213b0345b70ad75))
* **user-setup:** clarify account picker label ([e45fb8e](https://github.com/karma-yrb/ateliers-Bureautique/commit/e45fb8e7aaf948ba54d91ee8d6baceb67fdbcb8f))
* **ux:** affichage nom, étape lancement et reset section Préparer l'exercice ([cb59d55](https://github.com/karma-yrb/ateliers-Bureautique/commit/cb59d551856a72978c85759630695b28e9afc17d))
* **word-ex-032:** add missing source zip ([dfd15e0](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd15e09c68d52a5e74ac746d17a2390d647cc29))
* **word-ex-033:** clarifie description et etapes ([25a0c9c](https://github.com/karma-yrb/ateliers-Bureautique/commit/25a0c9c149006a31657706ea2effaca8f242ec44))
* **word-ex-073:** add missing logo download ([5dabe5b](https://github.com/karma-yrb/ateliers-Bureautique/commit/5dabe5b2bf78aa1120782d7c482b8401370586ba))
* **word-mise-en-colonne:** corrige le rendu et enrichit les consignes ([6dedbf9](https://github.com/karma-yrb/ateliers-Bureautique/commit/6dedbf97b578e2ead0b9a00372c26cf035045df4))
* **word:** add missing image download ([9d019c7](https://github.com/karma-yrb/ateliers-Bureautique/commit/9d019c78392b41dc4c0c4370ab5c1bed1d111fc3))
* **word:** add missing image download ([dacf1cd](https://github.com/karma-yrb/ateliers-Bureautique/commit/dacf1cdf3b6baf6bfaf97af4f3115920c8e8dc75))
* **word:** add missing image download ([9535151](https://github.com/karma-yrb/ateliers-Bureautique/commit/9535151b4abf43afa3d4c34b51cfab3942558db4))
* **word:** add missing image download ([84472c9](https://github.com/karma-yrb/ateliers-Bureautique/commit/84472c92e010b32a7fef5cbe73856fdfdb327440))
* **word:** add missing image download ([8d1b1d4](https://github.com/karma-yrb/ateliers-Bureautique/commit/8d1b1d4d2052433574a2982bbe0d4598add28393))
* **word:** add missing image download for ex-081 ([2371bb2](https://github.com/karma-yrb/ateliers-Bureautique/commit/2371bb2f3a252fe6c457da714915cc28747c0f96))
* **word:** add missing secondary resource ([fb3f145](https://github.com/karma-yrb/ateliers-Bureautique/commit/fb3f1455fd18b5e13c93e134029ab1323bbea8f9))
* **word:** add missing secondary resource ([907b33f](https://github.com/karma-yrb/ateliers-Bureautique/commit/907b33f87bf1b66efec42f4d4462b0f83d1cb7d5))
* **word:** add missing secondary resource ([249b667](https://github.com/karma-yrb/ateliers-Bureautique/commit/249b667d194b895cc8645ec14c4c3e90655fbe8d))
* **word:** add missing secondary resource ([1fed0c3](https://github.com/karma-yrb/ateliers-Bureautique/commit/1fed0c3faece2969961b3a385a494a0a01e55608))
* **word:** add missing secondary resource ([5fef045](https://github.com/karma-yrb/ateliers-Bureautique/commit/5fef0451074d970169a8219a9855dac3e3c7e91f))
* **word:** add missing secondary resource ([212c72c](https://github.com/karma-yrb/ateliers-Bureautique/commit/212c72c4cf74b9d149eb3f709d18bf24d4693404))
* **word:** add missing secondary resource ([5e32189](https://github.com/karma-yrb/ateliers-Bureautique/commit/5e3218978b58a63f540e0fe50dd7d5348615c9f8))
* **word:** add missing secondary resource ([da87c1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/da87c1e7dee51e69dd2f92e072108ade1f932d0f))
* **word:** ajuste les descriptions et etapes d'exercices ([9d2fa0b](https://github.com/karma-yrb/ateliers-Bureautique/commit/9d2fa0b9e238675f566e2860222188e9244a8430))
* **word:** keep only zip resource for ex-043 ([039bbb1](https://github.com/karma-yrb/ateliers-Bureautique/commit/039bbb197a4a485b62adaa6efe6428d852f1c81d))
* **word:** refine font setup instructions for ex-039 ([a54bbc4](https://github.com/karma-yrb/ateliers-Bureautique/commit/a54bbc4095c8eef4924cbb0b7613560883fbf7b4))
* **word:** remove invalid workfile for ex-047 ([243ca95](https://github.com/karma-yrb/ateliers-Bureautique/commit/243ca95a2767ee6b8d918501fd0d559cfe16a35d))
* **word:** remove invalid workfile for ex-076 ([10c9c04](https://github.com/karma-yrb/ateliers-Bureautique/commit/10c9c046613554675fcb37cc2716497bf6a60c74))
* **word:** remove invalid workfile link ([ef8e8ea](https://github.com/karma-yrb/ateliers-Bureautique/commit/ef8e8eabf5486d0822309cda60e5b60bc7bcdab1))
* **word:** remove invalid workfile link ([5b08394](https://github.com/karma-yrb/ateliers-Bureautique/commit/5b083940d23a311d8917e528d182e9dcf603598e))
* **word:** remove invalid workfile link ([7185ee8](https://github.com/karma-yrb/ateliers-Bureautique/commit/7185ee874d8d5edfbfc49559d9b1daceca6d6cc8))
* **word:** remove invalid workfile links ([ba2c48e](https://github.com/karma-yrb/ateliers-Bureautique/commit/ba2c48e89989ab3d5931bfdfa329853e06f5d58c))
* **word:** remove invalid workfile links ([bd263d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/bd263d0e588bc7cf899e1b22727de42df0147a7e))
* **word:** remove invalid workfile links ([57f244b](https://github.com/karma-yrb/ateliers-Bureautique/commit/57f244bedb580eda1404ae9744cf423719f75a29))
* **word:** remove invalid workfile links ([42150a1](https://github.com/karma-yrb/ateliers-Bureautique/commit/42150a1c7e04180ea9710404f97723c8e5f83936))
* **word:** remove redundant workfile download mentions ([8ad87b9](https://github.com/karma-yrb/ateliers-Bureautique/commit/8ad87b98bb7e72aee0b08355a7c3265844f93394))
* **word:** repair broken instructions for ex-039 ([2b17558](https://github.com/karma-yrb/ateliers-Bureautique/commit/2b175588d11fab2e95650ce7116ee19a01d78503))
* **word:** repair ex-039 encoding-safe font install step ([3c187ef](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c187ef613ce3e9dc44a5af2b8ae7f6a8470e5ac))
* **word:** repair misencoded completion icon ([3c3b0d3](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c3b0d3442fdba11927e2a96147444911f1e6f35))
* **word:** replace invalid workfile with download resource ([0fa1067](https://github.com/karma-yrb/ateliers-Bureautique/commit/0fa106764f548f0b91b3a99573d10977d07b110b))
* **word:** replace invalid workfile with download resource ([6db5aa4](https://github.com/karma-yrb/ateliers-Bureautique/commit/6db5aa42f3cbcb01c23395c79f7bc48a052d42f0))
* **word:** replace repeated intro with default Word start steps for ex-076 ([af58b71](https://github.com/karma-yrb/ateliers-Bureautique/commit/af58b7193643980dc441fa3e5bc5a47f7115f862))
* **word:** restore proper accents in ex-039 font instructions ([4b90a4b](https://github.com/karma-yrb/ateliers-Bureautique/commit/4b90a4bb1c9c0a96105a7804a8382683fd55c1e9))
* **word:** restore proper accents in ex-063 intro step ([f13bd79](https://github.com/karma-yrb/ateliers-Bureautique/commit/f13bd79c5f368f0236b2f1f232c52d675388b93d))
* **word:** restore proper accents in ex-076 setup steps ([b6a9bbf](https://github.com/karma-yrb/ateliers-Bureautique/commit/b6a9bbf1f5e11519f21c8cdcfedd3f1d4394ae6e))
* **word:** set explicit single download label for ex-043 ([4823acb](https://github.com/karma-yrb/ateliers-Bureautique/commit/4823acb1256b9a9bce84883e4a1a3c9d4d84ef9f))
* **workfile:** hide unusable open file button ([507a385](https://github.com/karma-yrb/ateliers-Bureautique/commit/507a3851b8d619e52429c401824ba82b0285bbbc))

## [1.24.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.7...v1.24.0) (2026-07-15)


### Features

* **assets:** localize exercise source assets ([f09307c](https://github.com/karma-yrb/ateliers-Bureautique/commit/f09307c920e7797db5fc8338e04d78d46ebb02cf))
* **assets:** support public drive download links ([70c3588](https://github.com/karma-yrb/ateliers-Bureautique/commit/70c3588586ee8e23ec444b2bb3235a80d59c9117))
* **availability:** add module and exercise activation overrides ([4efc581](https://github.com/karma-yrb/ateliers-Bureautique/commit/4efc58140c0faab68d850fe8eade10565b192165))
* **connected:** add deployment config, prefer server-backed user folders, and handle local/server progress conflicts ([52fd4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/52fd4f76c81dd68a45eee4534e86f07cbf0495c6))
* **connected:** add explicit local or server folder selection in user setup ([6fad7a2](https://github.com/karma-yrb/ateliers-Bureautique/commit/6fad7a2e1b2240c4bdca278984e9ce44bfd5e9d3))
* **connected:** clarify local and server folder actions in user setup ([12a32f3](https://github.com/karma-yrb/ateliers-Bureautique/commit/12a32f36b6ef6d487b38e7d6ab7791f52e9b61de))
* **connected:** guide local and server folder reuse in user setup ([11f82fe](https://github.com/karma-yrb/ateliers-Bureautique/commit/11f82fef1057f5aa0958b2cb7ed7b35aac726232))
* **core:** add exercise feedback and usability reports ([5db0fdb](https://github.com/karma-yrb/ateliers-Bureautique/commit/5db0fdb394d3f86b4c4be56ded3a40c6dd8d4d45))
* **header:** deplacer l'accueil bureautique dans le header ([50109fc](https://github.com/karma-yrb/ateliers-Bureautique/commit/50109fc5c1e87519350596edead3b0b31eedd139))
* **home:** refine landing page hero and enable PowerPoint ([c8261fb](https://github.com/karma-yrb/ateliers-Bureautique/commit/c8261fb968e333834906cc5978744948210a1d41))
* **modules:** ajouter la mention des sources Clic-formation ([24f247a](https://github.com/karma-yrb/ateliers-Bureautique/commit/24f247a70a0e100efd9c66564bfa4f0e9001e896))
* **modules:** ajouter le bouton accueil bureautique ([97fff79](https://github.com/karma-yrb/ateliers-Bureautique/commit/97fff799a2adb646f44c3f339130d9bcffd375a3))
* **powerpoint:** add powerpoint workshop ([ab2eebb](https://github.com/karma-yrb/ateliers-Bureautique/commit/ab2eebb2c6af3eb244d94b281712e243be6ecd5f))
* **theme:** personnalise l'identite visuelle des modules ([ac7c7b9](https://github.com/karma-yrb/ateliers-Bureautique/commit/ac7c7b931ce1e5856d48ea951eece20fe4b45a9d))


### Bug Fixes

* **deploy:** publish powerpoint page ([03f45c0](https://github.com/karma-yrb/ateliers-Bureautique/commit/03f45c09f46a823c104f519ea9df4f4baea95d43))
* **excel-ex-001:** add explicit captions for each result image ([3411f6e](https://github.com/karma-yrb/ateliers-Bureautique/commit/3411f6e29b035e84313dc719e608e1953eb58e36))
* **excel-ex-011:** harmonize steps into a single coherent list ([60bcc2f](https://github.com/karma-yrb/ateliers-Bureautique/commit/60bcc2f76859f8af8ac326a2a06355193a87cb6d))
* **excel-ex-016:** rewrite instructions to be clear and digestible ([1b82778](https://github.com/karma-yrb/ateliers-Bureautique/commit/1b82778c414b31062d3989599becc978340a53d7))
* **excel-ex-022:** add explicit decompression step and clearer workflow ([a1cac39](https://github.com/karma-yrb/ateliers-Bureautique/commit/a1cac3915940045e8816b16c5cc989f8761f4527))
* **excel-ex-026:** reorder workflow and end with icon insertion ([d185a1b](https://github.com/karma-yrb/ateliers-Bureautique/commit/d185a1b36e4a56734ec367bdd1cb7e91b4afcc90))
* **excel-ex-031:** rewrite unclear mixed text into actionable steps ([25b03d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/25b03d0c0dda624e16ebafc40837785c42625d43))
* **excel-ex-032:** clarify coccinelle and Louis Braille image insertion ([e6e5e4d](https://github.com/karma-yrb/ateliers-Bureautique/commit/e6e5e4d2ed103e0046f21286540acf7d02b60b6c))
* **excel-ex-033:** remove repeated decompression wording ([30023ed](https://github.com/karma-yrb/ateliers-Bureautique/commit/30023ed0845dffcec67b08606629d115654f0483))
* **excel-ex-037:** remove enonce image and normalize download link roles ([8a9880e](https://github.com/karma-yrb/ateliers-Bureautique/commit/8a9880e52d9b749cb82796f5f2247f4ab3715e69))
* **excel:** corriger les enonces critiques ([ac00736](https://github.com/karma-yrb/ateliers-Bureautique/commit/ac00736319c6f8f68b2e45fed15d0e31e266a479))
* **feedback:** align selected toggle colors ([8fe8295](https://github.com/karma-yrb/ateliers-Bureautique/commit/8fe8295b414b6bf58e1a1c5d38fc57845e8b898b))
* **header:** corriger le lien accueil bureautique ([e2aa251](https://github.com/karma-yrb/ateliers-Bureautique/commit/e2aa251be1b84b0b52e13eecef95bf44237923a9))
* **header:** corriger le retour vers l'accueil publie ([565a4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/565a4f74b9aab66da0ae191b3515e5333636bd74))
* **home:** disable powerpoint access ([c359c1f](https://github.com/karma-yrb/ateliers-Bureautique/commit/c359c1f86b4ba7a688fa169930b693c4a5858e15))
* **home:** hide powerpoint access ([aeb54f6](https://github.com/karma-yrb/ateliers-Bureautique/commit/aeb54f60d9599ad7643235f7cea843e4cae0703a))
* **homepage:** display global version badge ([8c35d9d](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c35d9deb38d8e6e737100df2260c6183d5d5e39))
* **home:** reactivate powerpoint access ([8c231a8](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c231a8df9d2690029e740b179d387b3c0ffa846))
* **home:** reduce disabled powerpoint opacity ([9f2255c](https://github.com/karma-yrb/ateliers-Bureautique/commit/9f2255ce946681515b2b7f804f656ca9b6e50cff))
* **modal:** unifie et simplifie la fin d'exercice ([334ba1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/334ba1e21d02ae259f897270a69ed5913c443201))
* **modules:** link version badge to releases ([4fab6ec](https://github.com/karma-yrb/ateliers-Bureautique/commit/4fab6ec72335fc7ef822b926fe3e33bc0d527f83))
* **modules:** link version badge to releases ([21fee96](https://github.com/karma-yrb/ateliers-Bureautique/commit/21fee96aee15ab353af4aed957768654408c226f))
* **modules:** persist release badge links ([d91b501](https://github.com/karma-yrb/ateliers-Bureautique/commit/d91b501802b2aad436cff05cbddb7c293ac2a592))
* **modules:** restaurer le bouton accueil bureautique ([6baae3c](https://github.com/karma-yrb/ateliers-Bureautique/commit/6baae3c0cdbc50310dbb4cb876d3c6abe997c9cd))
* **powerpoint:** align statement and result visuals in structured exercise data ([dfd3113](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd311327e2937e75e0731b8579dedb15ac66172))
* **release:** run root npm commands through cmd on windows ([3adb0f9](https://github.com/karma-yrb/ateliers-Bureautique/commit/3adb0f97055fe2656d741b4f5313f1cb01e694d1))
* **release:** support npm invocation on windows ([3fd0b20](https://github.com/karma-yrb/ateliers-Bureautique/commit/3fd0b20a544be9f0dc2cce6c58da1e950ea20b7d))
* **repo:** nettoie le backup et fiabilise le test html ([f3c1040](https://github.com/karma-yrb/ateliers-Bureautique/commit/f3c1040033d304bc63b5b9590a384efc8c727764))
* **runtime:** corrige navigation descriptions et noms de telechargement ([fad074d](https://github.com/karma-yrb/ateliers-Bureautique/commit/fad074d5cc7eae944ab8d64e46134f199e484d6e))
* **ui:** corrige l icone du selecteur de dossier ([318113a](https://github.com/karma-yrb/ateliers-Bureautique/commit/318113a7cc5a1f1ec4f305ff471f33572290f8c8))
* **ui:** corrige les icones du menu utilisateur ([2051715](https://github.com/karma-yrb/ateliers-Bureautique/commit/2051715c9d252ce88a39f45fd213b0345b70ad75))
* **user-setup:** clarify account picker label ([e45fb8e](https://github.com/karma-yrb/ateliers-Bureautique/commit/e45fb8e7aaf948ba54d91ee8d6baceb67fdbcb8f))
* **ux:** affichage nom, étape lancement et reset section Préparer l'exercice ([cb59d55](https://github.com/karma-yrb/ateliers-Bureautique/commit/cb59d551856a72978c85759630695b28e9afc17d))
* **word-ex-032:** add missing source zip ([dfd15e0](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd15e09c68d52a5e74ac746d17a2390d647cc29))
* **word-ex-033:** clarifie description et etapes ([25a0c9c](https://github.com/karma-yrb/ateliers-Bureautique/commit/25a0c9c149006a31657706ea2effaca8f242ec44))
* **word-ex-073:** add missing logo download ([5dabe5b](https://github.com/karma-yrb/ateliers-Bureautique/commit/5dabe5b2bf78aa1120782d7c482b8401370586ba))
* **word-mise-en-colonne:** corrige le rendu et enrichit les consignes ([6dedbf9](https://github.com/karma-yrb/ateliers-Bureautique/commit/6dedbf97b578e2ead0b9a00372c26cf035045df4))
* **word:** add missing image download ([9d019c7](https://github.com/karma-yrb/ateliers-Bureautique/commit/9d019c78392b41dc4c0c4370ab5c1bed1d111fc3))
* **word:** add missing image download ([dacf1cd](https://github.com/karma-yrb/ateliers-Bureautique/commit/dacf1cdf3b6baf6bfaf97af4f3115920c8e8dc75))
* **word:** add missing image download ([9535151](https://github.com/karma-yrb/ateliers-Bureautique/commit/9535151b4abf43afa3d4c34b51cfab3942558db4))
* **word:** add missing image download ([84472c9](https://github.com/karma-yrb/ateliers-Bureautique/commit/84472c92e010b32a7fef5cbe73856fdfdb327440))
* **word:** add missing image download ([8d1b1d4](https://github.com/karma-yrb/ateliers-Bureautique/commit/8d1b1d4d2052433574a2982bbe0d4598add28393))
* **word:** add missing image download for ex-081 ([2371bb2](https://github.com/karma-yrb/ateliers-Bureautique/commit/2371bb2f3a252fe6c457da714915cc28747c0f96))
* **word:** add missing secondary resource ([fb3f145](https://github.com/karma-yrb/ateliers-Bureautique/commit/fb3f1455fd18b5e13c93e134029ab1323bbea8f9))
* **word:** add missing secondary resource ([907b33f](https://github.com/karma-yrb/ateliers-Bureautique/commit/907b33f87bf1b66efec42f4d4462b0f83d1cb7d5))
* **word:** add missing secondary resource ([249b667](https://github.com/karma-yrb/ateliers-Bureautique/commit/249b667d194b895cc8645ec14c4c3e90655fbe8d))
* **word:** add missing secondary resource ([1fed0c3](https://github.com/karma-yrb/ateliers-Bureautique/commit/1fed0c3faece2969961b3a385a494a0a01e55608))
* **word:** add missing secondary resource ([5fef045](https://github.com/karma-yrb/ateliers-Bureautique/commit/5fef0451074d970169a8219a9855dac3e3c7e91f))
* **word:** add missing secondary resource ([212c72c](https://github.com/karma-yrb/ateliers-Bureautique/commit/212c72c4cf74b9d149eb3f709d18bf24d4693404))
* **word:** add missing secondary resource ([5e32189](https://github.com/karma-yrb/ateliers-Bureautique/commit/5e3218978b58a63f540e0fe50dd7d5348615c9f8))
* **word:** add missing secondary resource ([da87c1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/da87c1e7dee51e69dd2f92e072108ade1f932d0f))
* **word:** ajuste les descriptions et etapes d'exercices ([9d2fa0b](https://github.com/karma-yrb/ateliers-Bureautique/commit/9d2fa0b9e238675f566e2860222188e9244a8430))
* **word:** keep only zip resource for ex-043 ([039bbb1](https://github.com/karma-yrb/ateliers-Bureautique/commit/039bbb197a4a485b62adaa6efe6428d852f1c81d))
* **word:** refine font setup instructions for ex-039 ([a54bbc4](https://github.com/karma-yrb/ateliers-Bureautique/commit/a54bbc4095c8eef4924cbb0b7613560883fbf7b4))
* **word:** remove invalid workfile for ex-047 ([243ca95](https://github.com/karma-yrb/ateliers-Bureautique/commit/243ca95a2767ee6b8d918501fd0d559cfe16a35d))
* **word:** remove invalid workfile for ex-076 ([10c9c04](https://github.com/karma-yrb/ateliers-Bureautique/commit/10c9c046613554675fcb37cc2716497bf6a60c74))
* **word:** remove invalid workfile link ([ef8e8ea](https://github.com/karma-yrb/ateliers-Bureautique/commit/ef8e8eabf5486d0822309cda60e5b60bc7bcdab1))
* **word:** remove invalid workfile link ([5b08394](https://github.com/karma-yrb/ateliers-Bureautique/commit/5b083940d23a311d8917e528d182e9dcf603598e))
* **word:** remove invalid workfile link ([7185ee8](https://github.com/karma-yrb/ateliers-Bureautique/commit/7185ee874d8d5edfbfc49559d9b1daceca6d6cc8))
* **word:** remove invalid workfile links ([ba2c48e](https://github.com/karma-yrb/ateliers-Bureautique/commit/ba2c48e89989ab3d5931bfdfa329853e06f5d58c))
* **word:** remove invalid workfile links ([bd263d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/bd263d0e588bc7cf899e1b22727de42df0147a7e))
* **word:** remove invalid workfile links ([57f244b](https://github.com/karma-yrb/ateliers-Bureautique/commit/57f244bedb580eda1404ae9744cf423719f75a29))
* **word:** remove invalid workfile links ([42150a1](https://github.com/karma-yrb/ateliers-Bureautique/commit/42150a1c7e04180ea9710404f97723c8e5f83936))
* **word:** remove redundant workfile download mentions ([8ad87b9](https://github.com/karma-yrb/ateliers-Bureautique/commit/8ad87b98bb7e72aee0b08355a7c3265844f93394))
* **word:** repair broken instructions for ex-039 ([2b17558](https://github.com/karma-yrb/ateliers-Bureautique/commit/2b175588d11fab2e95650ce7116ee19a01d78503))
* **word:** repair ex-039 encoding-safe font install step ([3c187ef](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c187ef613ce3e9dc44a5af2b8ae7f6a8470e5ac))
* **word:** repair misencoded completion icon ([3c3b0d3](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c3b0d3442fdba11927e2a96147444911f1e6f35))
* **word:** replace invalid workfile with download resource ([0fa1067](https://github.com/karma-yrb/ateliers-Bureautique/commit/0fa106764f548f0b91b3a99573d10977d07b110b))
* **word:** replace invalid workfile with download resource ([6db5aa4](https://github.com/karma-yrb/ateliers-Bureautique/commit/6db5aa42f3cbcb01c23395c79f7bc48a052d42f0))
* **word:** replace repeated intro with default Word start steps for ex-076 ([af58b71](https://github.com/karma-yrb/ateliers-Bureautique/commit/af58b7193643980dc441fa3e5bc5a47f7115f862))
* **word:** restore proper accents in ex-039 font instructions ([4b90a4b](https://github.com/karma-yrb/ateliers-Bureautique/commit/4b90a4bb1c9c0a96105a7804a8382683fd55c1e9))
* **word:** restore proper accents in ex-063 intro step ([f13bd79](https://github.com/karma-yrb/ateliers-Bureautique/commit/f13bd79c5f368f0236b2f1f232c52d675388b93d))
* **word:** restore proper accents in ex-076 setup steps ([b6a9bbf](https://github.com/karma-yrb/ateliers-Bureautique/commit/b6a9bbf1f5e11519f21c8cdcfedd3f1d4394ae6e))
* **word:** set explicit single download label for ex-043 ([4823acb](https://github.com/karma-yrb/ateliers-Bureautique/commit/4823acb1256b9a9bce84883e4a1a3c9d4d84ef9f))
* **workfile:** hide unusable open file button ([507a385](https://github.com/karma-yrb/ateliers-Bureautique/commit/507a3851b8d619e52429c401824ba82b0285bbbc))

## [1.23.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.7...v1.23.0) (2026-07-15)


### Features

* **assets:** localize exercise source assets ([f09307c](https://github.com/karma-yrb/ateliers-Bureautique/commit/f09307c920e7797db5fc8338e04d78d46ebb02cf))
* **assets:** support public drive download links ([70c3588](https://github.com/karma-yrb/ateliers-Bureautique/commit/70c3588586ee8e23ec444b2bb3235a80d59c9117))
* **availability:** add module and exercise activation overrides ([4efc581](https://github.com/karma-yrb/ateliers-Bureautique/commit/4efc58140c0faab68d850fe8eade10565b192165))
* **connected:** add deployment config, prefer server-backed user folders, and handle local/server progress conflicts ([52fd4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/52fd4f76c81dd68a45eee4534e86f07cbf0495c6))
* **connected:** add explicit local or server folder selection in user setup ([6fad7a2](https://github.com/karma-yrb/ateliers-Bureautique/commit/6fad7a2e1b2240c4bdca278984e9ce44bfd5e9d3))
* **connected:** clarify local and server folder actions in user setup ([12a32f3](https://github.com/karma-yrb/ateliers-Bureautique/commit/12a32f36b6ef6d487b38e7d6ab7791f52e9b61de))
* **connected:** guide local and server folder reuse in user setup ([11f82fe](https://github.com/karma-yrb/ateliers-Bureautique/commit/11f82fef1057f5aa0958b2cb7ed7b35aac726232))
* **core:** add exercise feedback and usability reports ([5db0fdb](https://github.com/karma-yrb/ateliers-Bureautique/commit/5db0fdb394d3f86b4c4be56ded3a40c6dd8d4d45))
* **header:** deplacer l'accueil bureautique dans le header ([50109fc](https://github.com/karma-yrb/ateliers-Bureautique/commit/50109fc5c1e87519350596edead3b0b31eedd139))
* **home:** refine landing page hero and enable PowerPoint ([c8261fb](https://github.com/karma-yrb/ateliers-Bureautique/commit/c8261fb968e333834906cc5978744948210a1d41))
* **modules:** ajouter le bouton accueil bureautique ([97fff79](https://github.com/karma-yrb/ateliers-Bureautique/commit/97fff799a2adb646f44c3f339130d9bcffd375a3))
* **powerpoint:** add powerpoint workshop ([ab2eebb](https://github.com/karma-yrb/ateliers-Bureautique/commit/ab2eebb2c6af3eb244d94b281712e243be6ecd5f))
* **theme:** personnalise l'identite visuelle des modules ([ac7c7b9](https://github.com/karma-yrb/ateliers-Bureautique/commit/ac7c7b931ce1e5856d48ea951eece20fe4b45a9d))


### Bug Fixes

* **deploy:** publish powerpoint page ([03f45c0](https://github.com/karma-yrb/ateliers-Bureautique/commit/03f45c09f46a823c104f519ea9df4f4baea95d43))
* **excel-ex-001:** add explicit captions for each result image ([3411f6e](https://github.com/karma-yrb/ateliers-Bureautique/commit/3411f6e29b035e84313dc719e608e1953eb58e36))
* **excel-ex-011:** harmonize steps into a single coherent list ([60bcc2f](https://github.com/karma-yrb/ateliers-Bureautique/commit/60bcc2f76859f8af8ac326a2a06355193a87cb6d))
* **excel-ex-016:** rewrite instructions to be clear and digestible ([1b82778](https://github.com/karma-yrb/ateliers-Bureautique/commit/1b82778c414b31062d3989599becc978340a53d7))
* **excel-ex-022:** add explicit decompression step and clearer workflow ([a1cac39](https://github.com/karma-yrb/ateliers-Bureautique/commit/a1cac3915940045e8816b16c5cc989f8761f4527))
* **excel-ex-026:** reorder workflow and end with icon insertion ([d185a1b](https://github.com/karma-yrb/ateliers-Bureautique/commit/d185a1b36e4a56734ec367bdd1cb7e91b4afcc90))
* **excel-ex-031:** rewrite unclear mixed text into actionable steps ([25b03d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/25b03d0c0dda624e16ebafc40837785c42625d43))
* **excel-ex-032:** clarify coccinelle and Louis Braille image insertion ([e6e5e4d](https://github.com/karma-yrb/ateliers-Bureautique/commit/e6e5e4d2ed103e0046f21286540acf7d02b60b6c))
* **excel-ex-033:** remove repeated decompression wording ([30023ed](https://github.com/karma-yrb/ateliers-Bureautique/commit/30023ed0845dffcec67b08606629d115654f0483))
* **excel-ex-037:** remove enonce image and normalize download link roles ([8a9880e](https://github.com/karma-yrb/ateliers-Bureautique/commit/8a9880e52d9b749cb82796f5f2247f4ab3715e69))
* **excel:** corriger les enonces critiques ([ac00736](https://github.com/karma-yrb/ateliers-Bureautique/commit/ac00736319c6f8f68b2e45fed15d0e31e266a479))
* **feedback:** align selected toggle colors ([8fe8295](https://github.com/karma-yrb/ateliers-Bureautique/commit/8fe8295b414b6bf58e1a1c5d38fc57845e8b898b))
* **header:** corriger le lien accueil bureautique ([e2aa251](https://github.com/karma-yrb/ateliers-Bureautique/commit/e2aa251be1b84b0b52e13eecef95bf44237923a9))
* **header:** corriger le retour vers l'accueil publie ([565a4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/565a4f74b9aab66da0ae191b3515e5333636bd74))
* **home:** disable powerpoint access ([c359c1f](https://github.com/karma-yrb/ateliers-Bureautique/commit/c359c1f86b4ba7a688fa169930b693c4a5858e15))
* **home:** hide powerpoint access ([aeb54f6](https://github.com/karma-yrb/ateliers-Bureautique/commit/aeb54f60d9599ad7643235f7cea843e4cae0703a))
* **homepage:** display global version badge ([8c35d9d](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c35d9deb38d8e6e737100df2260c6183d5d5e39))
* **home:** reactivate powerpoint access ([8c231a8](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c231a8df9d2690029e740b179d387b3c0ffa846))
* **home:** reduce disabled powerpoint opacity ([9f2255c](https://github.com/karma-yrb/ateliers-Bureautique/commit/9f2255ce946681515b2b7f804f656ca9b6e50cff))
* **modal:** unifie et simplifie la fin d'exercice ([334ba1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/334ba1e21d02ae259f897270a69ed5913c443201))
* **modules:** link version badge to releases ([4fab6ec](https://github.com/karma-yrb/ateliers-Bureautique/commit/4fab6ec72335fc7ef822b926fe3e33bc0d527f83))
* **modules:** link version badge to releases ([21fee96](https://github.com/karma-yrb/ateliers-Bureautique/commit/21fee96aee15ab353af4aed957768654408c226f))
* **modules:** persist release badge links ([d91b501](https://github.com/karma-yrb/ateliers-Bureautique/commit/d91b501802b2aad436cff05cbddb7c293ac2a592))
* **modules:** restaurer le bouton accueil bureautique ([6baae3c](https://github.com/karma-yrb/ateliers-Bureautique/commit/6baae3c0cdbc50310dbb4cb876d3c6abe997c9cd))
* **powerpoint:** align statement and result visuals in structured exercise data ([dfd3113](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd311327e2937e75e0731b8579dedb15ac66172))
* **release:** run root npm commands through cmd on windows ([3adb0f9](https://github.com/karma-yrb/ateliers-Bureautique/commit/3adb0f97055fe2656d741b4f5313f1cb01e694d1))
* **release:** support npm invocation on windows ([3fd0b20](https://github.com/karma-yrb/ateliers-Bureautique/commit/3fd0b20a544be9f0dc2cce6c58da1e950ea20b7d))
* **repo:** nettoie le backup et fiabilise le test html ([f3c1040](https://github.com/karma-yrb/ateliers-Bureautique/commit/f3c1040033d304bc63b5b9590a384efc8c727764))
* **runtime:** corrige navigation descriptions et noms de telechargement ([fad074d](https://github.com/karma-yrb/ateliers-Bureautique/commit/fad074d5cc7eae944ab8d64e46134f199e484d6e))
* **ui:** corrige l icone du selecteur de dossier ([318113a](https://github.com/karma-yrb/ateliers-Bureautique/commit/318113a7cc5a1f1ec4f305ff471f33572290f8c8))
* **ui:** corrige les icones du menu utilisateur ([2051715](https://github.com/karma-yrb/ateliers-Bureautique/commit/2051715c9d252ce88a39f45fd213b0345b70ad75))
* **user-setup:** clarify account picker label ([e45fb8e](https://github.com/karma-yrb/ateliers-Bureautique/commit/e45fb8e7aaf948ba54d91ee8d6baceb67fdbcb8f))
* **ux:** affichage nom, étape lancement et reset section Préparer l'exercice ([cb59d55](https://github.com/karma-yrb/ateliers-Bureautique/commit/cb59d551856a72978c85759630695b28e9afc17d))
* **word-ex-032:** add missing source zip ([dfd15e0](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd15e09c68d52a5e74ac746d17a2390d647cc29))
* **word-ex-033:** clarifie description et etapes ([25a0c9c](https://github.com/karma-yrb/ateliers-Bureautique/commit/25a0c9c149006a31657706ea2effaca8f242ec44))
* **word-ex-073:** add missing logo download ([5dabe5b](https://github.com/karma-yrb/ateliers-Bureautique/commit/5dabe5b2bf78aa1120782d7c482b8401370586ba))
* **word-mise-en-colonne:** corrige le rendu et enrichit les consignes ([6dedbf9](https://github.com/karma-yrb/ateliers-Bureautique/commit/6dedbf97b578e2ead0b9a00372c26cf035045df4))
* **word:** add missing image download ([9d019c7](https://github.com/karma-yrb/ateliers-Bureautique/commit/9d019c78392b41dc4c0c4370ab5c1bed1d111fc3))
* **word:** add missing image download ([dacf1cd](https://github.com/karma-yrb/ateliers-Bureautique/commit/dacf1cdf3b6baf6bfaf97af4f3115920c8e8dc75))
* **word:** add missing image download ([9535151](https://github.com/karma-yrb/ateliers-Bureautique/commit/9535151b4abf43afa3d4c34b51cfab3942558db4))
* **word:** add missing image download ([84472c9](https://github.com/karma-yrb/ateliers-Bureautique/commit/84472c92e010b32a7fef5cbe73856fdfdb327440))
* **word:** add missing image download ([8d1b1d4](https://github.com/karma-yrb/ateliers-Bureautique/commit/8d1b1d4d2052433574a2982bbe0d4598add28393))
* **word:** add missing image download for ex-081 ([2371bb2](https://github.com/karma-yrb/ateliers-Bureautique/commit/2371bb2f3a252fe6c457da714915cc28747c0f96))
* **word:** add missing secondary resource ([fb3f145](https://github.com/karma-yrb/ateliers-Bureautique/commit/fb3f1455fd18b5e13c93e134029ab1323bbea8f9))
* **word:** add missing secondary resource ([907b33f](https://github.com/karma-yrb/ateliers-Bureautique/commit/907b33f87bf1b66efec42f4d4462b0f83d1cb7d5))
* **word:** add missing secondary resource ([249b667](https://github.com/karma-yrb/ateliers-Bureautique/commit/249b667d194b895cc8645ec14c4c3e90655fbe8d))
* **word:** add missing secondary resource ([1fed0c3](https://github.com/karma-yrb/ateliers-Bureautique/commit/1fed0c3faece2969961b3a385a494a0a01e55608))
* **word:** add missing secondary resource ([5fef045](https://github.com/karma-yrb/ateliers-Bureautique/commit/5fef0451074d970169a8219a9855dac3e3c7e91f))
* **word:** add missing secondary resource ([212c72c](https://github.com/karma-yrb/ateliers-Bureautique/commit/212c72c4cf74b9d149eb3f709d18bf24d4693404))
* **word:** add missing secondary resource ([5e32189](https://github.com/karma-yrb/ateliers-Bureautique/commit/5e3218978b58a63f540e0fe50dd7d5348615c9f8))
* **word:** add missing secondary resource ([da87c1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/da87c1e7dee51e69dd2f92e072108ade1f932d0f))
* **word:** ajuste les descriptions et etapes d'exercices ([9d2fa0b](https://github.com/karma-yrb/ateliers-Bureautique/commit/9d2fa0b9e238675f566e2860222188e9244a8430))
* **word:** keep only zip resource for ex-043 ([039bbb1](https://github.com/karma-yrb/ateliers-Bureautique/commit/039bbb197a4a485b62adaa6efe6428d852f1c81d))
* **word:** refine font setup instructions for ex-039 ([a54bbc4](https://github.com/karma-yrb/ateliers-Bureautique/commit/a54bbc4095c8eef4924cbb0b7613560883fbf7b4))
* **word:** remove invalid workfile for ex-047 ([243ca95](https://github.com/karma-yrb/ateliers-Bureautique/commit/243ca95a2767ee6b8d918501fd0d559cfe16a35d))
* **word:** remove invalid workfile for ex-076 ([10c9c04](https://github.com/karma-yrb/ateliers-Bureautique/commit/10c9c046613554675fcb37cc2716497bf6a60c74))
* **word:** remove invalid workfile link ([ef8e8ea](https://github.com/karma-yrb/ateliers-Bureautique/commit/ef8e8eabf5486d0822309cda60e5b60bc7bcdab1))
* **word:** remove invalid workfile link ([5b08394](https://github.com/karma-yrb/ateliers-Bureautique/commit/5b083940d23a311d8917e528d182e9dcf603598e))
* **word:** remove invalid workfile link ([7185ee8](https://github.com/karma-yrb/ateliers-Bureautique/commit/7185ee874d8d5edfbfc49559d9b1daceca6d6cc8))
* **word:** remove invalid workfile links ([ba2c48e](https://github.com/karma-yrb/ateliers-Bureautique/commit/ba2c48e89989ab3d5931bfdfa329853e06f5d58c))
* **word:** remove invalid workfile links ([bd263d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/bd263d0e588bc7cf899e1b22727de42df0147a7e))
* **word:** remove invalid workfile links ([57f244b](https://github.com/karma-yrb/ateliers-Bureautique/commit/57f244bedb580eda1404ae9744cf423719f75a29))
* **word:** remove invalid workfile links ([42150a1](https://github.com/karma-yrb/ateliers-Bureautique/commit/42150a1c7e04180ea9710404f97723c8e5f83936))
* **word:** remove redundant workfile download mentions ([8ad87b9](https://github.com/karma-yrb/ateliers-Bureautique/commit/8ad87b98bb7e72aee0b08355a7c3265844f93394))
* **word:** repair broken instructions for ex-039 ([2b17558](https://github.com/karma-yrb/ateliers-Bureautique/commit/2b175588d11fab2e95650ce7116ee19a01d78503))
* **word:** repair ex-039 encoding-safe font install step ([3c187ef](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c187ef613ce3e9dc44a5af2b8ae7f6a8470e5ac))
* **word:** repair misencoded completion icon ([3c3b0d3](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c3b0d3442fdba11927e2a96147444911f1e6f35))
* **word:** replace invalid workfile with download resource ([0fa1067](https://github.com/karma-yrb/ateliers-Bureautique/commit/0fa106764f548f0b91b3a99573d10977d07b110b))
* **word:** replace invalid workfile with download resource ([6db5aa4](https://github.com/karma-yrb/ateliers-Bureautique/commit/6db5aa42f3cbcb01c23395c79f7bc48a052d42f0))
* **word:** replace repeated intro with default Word start steps for ex-076 ([af58b71](https://github.com/karma-yrb/ateliers-Bureautique/commit/af58b7193643980dc441fa3e5bc5a47f7115f862))
* **word:** restore proper accents in ex-039 font instructions ([4b90a4b](https://github.com/karma-yrb/ateliers-Bureautique/commit/4b90a4bb1c9c0a96105a7804a8382683fd55c1e9))
* **word:** restore proper accents in ex-063 intro step ([f13bd79](https://github.com/karma-yrb/ateliers-Bureautique/commit/f13bd79c5f368f0236b2f1f232c52d675388b93d))
* **word:** restore proper accents in ex-076 setup steps ([b6a9bbf](https://github.com/karma-yrb/ateliers-Bureautique/commit/b6a9bbf1f5e11519f21c8cdcfedd3f1d4394ae6e))
* **word:** set explicit single download label for ex-043 ([4823acb](https://github.com/karma-yrb/ateliers-Bureautique/commit/4823acb1256b9a9bce84883e4a1a3c9d4d84ef9f))
* **workfile:** hide unusable open file button ([507a385](https://github.com/karma-yrb/ateliers-Bureautique/commit/507a3851b8d619e52429c401824ba82b0285bbbc))

## [1.22.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.7...v1.22.0) (2026-07-15)


### Features

* **assets:** localize exercise source assets ([f09307c](https://github.com/karma-yrb/ateliers-Bureautique/commit/f09307c920e7797db5fc8338e04d78d46ebb02cf))
* **assets:** support public drive download links ([70c3588](https://github.com/karma-yrb/ateliers-Bureautique/commit/70c3588586ee8e23ec444b2bb3235a80d59c9117))
* **availability:** add module and exercise activation overrides ([4efc581](https://github.com/karma-yrb/ateliers-Bureautique/commit/4efc58140c0faab68d850fe8eade10565b192165))
* **connected:** add deployment config, prefer server-backed user folders, and handle local/server progress conflicts ([52fd4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/52fd4f76c81dd68a45eee4534e86f07cbf0495c6))
* **connected:** add explicit local or server folder selection in user setup ([6fad7a2](https://github.com/karma-yrb/ateliers-Bureautique/commit/6fad7a2e1b2240c4bdca278984e9ce44bfd5e9d3))
* **connected:** clarify local and server folder actions in user setup ([12a32f3](https://github.com/karma-yrb/ateliers-Bureautique/commit/12a32f36b6ef6d487b38e7d6ab7791f52e9b61de))
* **connected:** guide local and server folder reuse in user setup ([11f82fe](https://github.com/karma-yrb/ateliers-Bureautique/commit/11f82fef1057f5aa0958b2cb7ed7b35aac726232))
* **core:** add exercise feedback and usability reports ([5db0fdb](https://github.com/karma-yrb/ateliers-Bureautique/commit/5db0fdb394d3f86b4c4be56ded3a40c6dd8d4d45))
* **header:** deplacer l'accueil bureautique dans le header ([50109fc](https://github.com/karma-yrb/ateliers-Bureautique/commit/50109fc5c1e87519350596edead3b0b31eedd139))
* **home:** refine landing page hero and enable PowerPoint ([c8261fb](https://github.com/karma-yrb/ateliers-Bureautique/commit/c8261fb968e333834906cc5978744948210a1d41))
* **modules:** ajouter le bouton accueil bureautique ([97fff79](https://github.com/karma-yrb/ateliers-Bureautique/commit/97fff799a2adb646f44c3f339130d9bcffd375a3))
* **powerpoint:** add powerpoint workshop ([ab2eebb](https://github.com/karma-yrb/ateliers-Bureautique/commit/ab2eebb2c6af3eb244d94b281712e243be6ecd5f))
* **theme:** personnalise l'identite visuelle des modules ([ac7c7b9](https://github.com/karma-yrb/ateliers-Bureautique/commit/ac7c7b931ce1e5856d48ea951eece20fe4b45a9d))


### Bug Fixes

* **deploy:** publish powerpoint page ([03f45c0](https://github.com/karma-yrb/ateliers-Bureautique/commit/03f45c09f46a823c104f519ea9df4f4baea95d43))
* **excel-ex-001:** add explicit captions for each result image ([3411f6e](https://github.com/karma-yrb/ateliers-Bureautique/commit/3411f6e29b035e84313dc719e608e1953eb58e36))
* **excel-ex-011:** harmonize steps into a single coherent list ([60bcc2f](https://github.com/karma-yrb/ateliers-Bureautique/commit/60bcc2f76859f8af8ac326a2a06355193a87cb6d))
* **excel-ex-016:** rewrite instructions to be clear and digestible ([1b82778](https://github.com/karma-yrb/ateliers-Bureautique/commit/1b82778c414b31062d3989599becc978340a53d7))
* **excel-ex-022:** add explicit decompression step and clearer workflow ([a1cac39](https://github.com/karma-yrb/ateliers-Bureautique/commit/a1cac3915940045e8816b16c5cc989f8761f4527))
* **excel-ex-026:** reorder workflow and end with icon insertion ([d185a1b](https://github.com/karma-yrb/ateliers-Bureautique/commit/d185a1b36e4a56734ec367bdd1cb7e91b4afcc90))
* **excel-ex-031:** rewrite unclear mixed text into actionable steps ([25b03d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/25b03d0c0dda624e16ebafc40837785c42625d43))
* **excel-ex-032:** clarify coccinelle and Louis Braille image insertion ([e6e5e4d](https://github.com/karma-yrb/ateliers-Bureautique/commit/e6e5e4d2ed103e0046f21286540acf7d02b60b6c))
* **excel-ex-033:** remove repeated decompression wording ([30023ed](https://github.com/karma-yrb/ateliers-Bureautique/commit/30023ed0845dffcec67b08606629d115654f0483))
* **excel-ex-037:** remove enonce image and normalize download link roles ([8a9880e](https://github.com/karma-yrb/ateliers-Bureautique/commit/8a9880e52d9b749cb82796f5f2247f4ab3715e69))
* **feedback:** align selected toggle colors ([8fe8295](https://github.com/karma-yrb/ateliers-Bureautique/commit/8fe8295b414b6bf58e1a1c5d38fc57845e8b898b))
* **header:** corriger le lien accueil bureautique ([e2aa251](https://github.com/karma-yrb/ateliers-Bureautique/commit/e2aa251be1b84b0b52e13eecef95bf44237923a9))
* **header:** corriger le retour vers l'accueil publie ([565a4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/565a4f74b9aab66da0ae191b3515e5333636bd74))
* **home:** disable powerpoint access ([c359c1f](https://github.com/karma-yrb/ateliers-Bureautique/commit/c359c1f86b4ba7a688fa169930b693c4a5858e15))
* **home:** hide powerpoint access ([aeb54f6](https://github.com/karma-yrb/ateliers-Bureautique/commit/aeb54f60d9599ad7643235f7cea843e4cae0703a))
* **homepage:** display global version badge ([8c35d9d](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c35d9deb38d8e6e737100df2260c6183d5d5e39))
* **home:** reactivate powerpoint access ([8c231a8](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c231a8df9d2690029e740b179d387b3c0ffa846))
* **home:** reduce disabled powerpoint opacity ([9f2255c](https://github.com/karma-yrb/ateliers-Bureautique/commit/9f2255ce946681515b2b7f804f656ca9b6e50cff))
* **modal:** unifie et simplifie la fin d'exercice ([334ba1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/334ba1e21d02ae259f897270a69ed5913c443201))
* **modules:** link version badge to releases ([4fab6ec](https://github.com/karma-yrb/ateliers-Bureautique/commit/4fab6ec72335fc7ef822b926fe3e33bc0d527f83))
* **modules:** link version badge to releases ([21fee96](https://github.com/karma-yrb/ateliers-Bureautique/commit/21fee96aee15ab353af4aed957768654408c226f))
* **modules:** persist release badge links ([d91b501](https://github.com/karma-yrb/ateliers-Bureautique/commit/d91b501802b2aad436cff05cbddb7c293ac2a592))
* **modules:** restaurer le bouton accueil bureautique ([6baae3c](https://github.com/karma-yrb/ateliers-Bureautique/commit/6baae3c0cdbc50310dbb4cb876d3c6abe997c9cd))
* **powerpoint:** align statement and result visuals in structured exercise data ([dfd3113](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd311327e2937e75e0731b8579dedb15ac66172))
* **release:** run root npm commands through cmd on windows ([3adb0f9](https://github.com/karma-yrb/ateliers-Bureautique/commit/3adb0f97055fe2656d741b4f5313f1cb01e694d1))
* **release:** support npm invocation on windows ([3fd0b20](https://github.com/karma-yrb/ateliers-Bureautique/commit/3fd0b20a544be9f0dc2cce6c58da1e950ea20b7d))
* **repo:** nettoie le backup et fiabilise le test html ([f3c1040](https://github.com/karma-yrb/ateliers-Bureautique/commit/f3c1040033d304bc63b5b9590a384efc8c727764))
* **runtime:** corrige navigation descriptions et noms de telechargement ([fad074d](https://github.com/karma-yrb/ateliers-Bureautique/commit/fad074d5cc7eae944ab8d64e46134f199e484d6e))
* **ui:** corrige l icone du selecteur de dossier ([318113a](https://github.com/karma-yrb/ateliers-Bureautique/commit/318113a7cc5a1f1ec4f305ff471f33572290f8c8))
* **ui:** corrige les icones du menu utilisateur ([2051715](https://github.com/karma-yrb/ateliers-Bureautique/commit/2051715c9d252ce88a39f45fd213b0345b70ad75))
* **user-setup:** clarify account picker label ([e45fb8e](https://github.com/karma-yrb/ateliers-Bureautique/commit/e45fb8e7aaf948ba54d91ee8d6baceb67fdbcb8f))
* **ux:** affichage nom, étape lancement et reset section Préparer l'exercice ([cb59d55](https://github.com/karma-yrb/ateliers-Bureautique/commit/cb59d551856a72978c85759630695b28e9afc17d))
* **word-ex-032:** add missing source zip ([dfd15e0](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd15e09c68d52a5e74ac746d17a2390d647cc29))
* **word-ex-033:** clarifie description et etapes ([25a0c9c](https://github.com/karma-yrb/ateliers-Bureautique/commit/25a0c9c149006a31657706ea2effaca8f242ec44))
* **word-ex-073:** add missing logo download ([5dabe5b](https://github.com/karma-yrb/ateliers-Bureautique/commit/5dabe5b2bf78aa1120782d7c482b8401370586ba))
* **word-mise-en-colonne:** corrige le rendu et enrichit les consignes ([6dedbf9](https://github.com/karma-yrb/ateliers-Bureautique/commit/6dedbf97b578e2ead0b9a00372c26cf035045df4))
* **word:** add missing image download ([9d019c7](https://github.com/karma-yrb/ateliers-Bureautique/commit/9d019c78392b41dc4c0c4370ab5c1bed1d111fc3))
* **word:** add missing image download ([dacf1cd](https://github.com/karma-yrb/ateliers-Bureautique/commit/dacf1cdf3b6baf6bfaf97af4f3115920c8e8dc75))
* **word:** add missing image download ([9535151](https://github.com/karma-yrb/ateliers-Bureautique/commit/9535151b4abf43afa3d4c34b51cfab3942558db4))
* **word:** add missing image download ([84472c9](https://github.com/karma-yrb/ateliers-Bureautique/commit/84472c92e010b32a7fef5cbe73856fdfdb327440))
* **word:** add missing image download ([8d1b1d4](https://github.com/karma-yrb/ateliers-Bureautique/commit/8d1b1d4d2052433574a2982bbe0d4598add28393))
* **word:** add missing image download for ex-081 ([2371bb2](https://github.com/karma-yrb/ateliers-Bureautique/commit/2371bb2f3a252fe6c457da714915cc28747c0f96))
* **word:** add missing secondary resource ([fb3f145](https://github.com/karma-yrb/ateliers-Bureautique/commit/fb3f1455fd18b5e13c93e134029ab1323bbea8f9))
* **word:** add missing secondary resource ([907b33f](https://github.com/karma-yrb/ateliers-Bureautique/commit/907b33f87bf1b66efec42f4d4462b0f83d1cb7d5))
* **word:** add missing secondary resource ([249b667](https://github.com/karma-yrb/ateliers-Bureautique/commit/249b667d194b895cc8645ec14c4c3e90655fbe8d))
* **word:** add missing secondary resource ([1fed0c3](https://github.com/karma-yrb/ateliers-Bureautique/commit/1fed0c3faece2969961b3a385a494a0a01e55608))
* **word:** add missing secondary resource ([5fef045](https://github.com/karma-yrb/ateliers-Bureautique/commit/5fef0451074d970169a8219a9855dac3e3c7e91f))
* **word:** add missing secondary resource ([212c72c](https://github.com/karma-yrb/ateliers-Bureautique/commit/212c72c4cf74b9d149eb3f709d18bf24d4693404))
* **word:** add missing secondary resource ([5e32189](https://github.com/karma-yrb/ateliers-Bureautique/commit/5e3218978b58a63f540e0fe50dd7d5348615c9f8))
* **word:** add missing secondary resource ([da87c1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/da87c1e7dee51e69dd2f92e072108ade1f932d0f))
* **word:** ajuste les descriptions et etapes d'exercices ([9d2fa0b](https://github.com/karma-yrb/ateliers-Bureautique/commit/9d2fa0b9e238675f566e2860222188e9244a8430))
* **word:** keep only zip resource for ex-043 ([039bbb1](https://github.com/karma-yrb/ateliers-Bureautique/commit/039bbb197a4a485b62adaa6efe6428d852f1c81d))
* **word:** refine font setup instructions for ex-039 ([a54bbc4](https://github.com/karma-yrb/ateliers-Bureautique/commit/a54bbc4095c8eef4924cbb0b7613560883fbf7b4))
* **word:** remove invalid workfile for ex-047 ([243ca95](https://github.com/karma-yrb/ateliers-Bureautique/commit/243ca95a2767ee6b8d918501fd0d559cfe16a35d))
* **word:** remove invalid workfile for ex-076 ([10c9c04](https://github.com/karma-yrb/ateliers-Bureautique/commit/10c9c046613554675fcb37cc2716497bf6a60c74))
* **word:** remove invalid workfile link ([ef8e8ea](https://github.com/karma-yrb/ateliers-Bureautique/commit/ef8e8eabf5486d0822309cda60e5b60bc7bcdab1))
* **word:** remove invalid workfile link ([5b08394](https://github.com/karma-yrb/ateliers-Bureautique/commit/5b083940d23a311d8917e528d182e9dcf603598e))
* **word:** remove invalid workfile link ([7185ee8](https://github.com/karma-yrb/ateliers-Bureautique/commit/7185ee874d8d5edfbfc49559d9b1daceca6d6cc8))
* **word:** remove invalid workfile links ([ba2c48e](https://github.com/karma-yrb/ateliers-Bureautique/commit/ba2c48e89989ab3d5931bfdfa329853e06f5d58c))
* **word:** remove invalid workfile links ([bd263d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/bd263d0e588bc7cf899e1b22727de42df0147a7e))
* **word:** remove invalid workfile links ([57f244b](https://github.com/karma-yrb/ateliers-Bureautique/commit/57f244bedb580eda1404ae9744cf423719f75a29))
* **word:** remove invalid workfile links ([42150a1](https://github.com/karma-yrb/ateliers-Bureautique/commit/42150a1c7e04180ea9710404f97723c8e5f83936))
* **word:** remove redundant workfile download mentions ([8ad87b9](https://github.com/karma-yrb/ateliers-Bureautique/commit/8ad87b98bb7e72aee0b08355a7c3265844f93394))
* **word:** repair broken instructions for ex-039 ([2b17558](https://github.com/karma-yrb/ateliers-Bureautique/commit/2b175588d11fab2e95650ce7116ee19a01d78503))
* **word:** repair ex-039 encoding-safe font install step ([3c187ef](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c187ef613ce3e9dc44a5af2b8ae7f6a8470e5ac))
* **word:** repair misencoded completion icon ([3c3b0d3](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c3b0d3442fdba11927e2a96147444911f1e6f35))
* **word:** replace invalid workfile with download resource ([0fa1067](https://github.com/karma-yrb/ateliers-Bureautique/commit/0fa106764f548f0b91b3a99573d10977d07b110b))
* **word:** replace invalid workfile with download resource ([6db5aa4](https://github.com/karma-yrb/ateliers-Bureautique/commit/6db5aa42f3cbcb01c23395c79f7bc48a052d42f0))
* **word:** replace repeated intro with default Word start steps for ex-076 ([af58b71](https://github.com/karma-yrb/ateliers-Bureautique/commit/af58b7193643980dc441fa3e5bc5a47f7115f862))
* **word:** restore proper accents in ex-039 font instructions ([4b90a4b](https://github.com/karma-yrb/ateliers-Bureautique/commit/4b90a4bb1c9c0a96105a7804a8382683fd55c1e9))
* **word:** restore proper accents in ex-063 intro step ([f13bd79](https://github.com/karma-yrb/ateliers-Bureautique/commit/f13bd79c5f368f0236b2f1f232c52d675388b93d))
* **word:** restore proper accents in ex-076 setup steps ([b6a9bbf](https://github.com/karma-yrb/ateliers-Bureautique/commit/b6a9bbf1f5e11519f21c8cdcfedd3f1d4394ae6e))
* **word:** set explicit single download label for ex-043 ([4823acb](https://github.com/karma-yrb/ateliers-Bureautique/commit/4823acb1256b9a9bce84883e4a1a3c9d4d84ef9f))
* **workfile:** hide unusable open file button ([507a385](https://github.com/karma-yrb/ateliers-Bureautique/commit/507a3851b8d619e52429c401824ba82b0285bbbc))

## [1.21.0](///compare/v0.1.7...v1.21.0) (2026-07-15)


### Features

* **assets:** localize exercise source assets f09307c
* **assets:** support public drive download links 70c3588
* **availability:** add module and exercise activation overrides 4efc581
* **connected:** add deployment config, prefer server-backed user folders, and handle local/server progress conflicts 52fd4f7
* **connected:** add explicit local or server folder selection in user setup 6fad7a2
* **connected:** clarify local and server folder actions in user setup 12a32f3
* **connected:** guide local and server folder reuse in user setup 11f82fe
* **core:** add exercise feedback and usability reports 5db0fdb
* **header:** deplacer l'accueil bureautique dans le header 50109fc
* **home:** refine landing page hero and enable PowerPoint c8261fb
* **modules:** ajouter le bouton accueil bureautique 97fff79
* **powerpoint:** add powerpoint workshop ab2eebb
* **theme:** personnalise l'identite visuelle des modules ac7c7b9


### Bug Fixes

* **deploy:** publish powerpoint page 03f45c0
* **excel-ex-001:** add explicit captions for each result image 3411f6e
* **excel-ex-011:** harmonize steps into a single coherent list 60bcc2f
* **excel-ex-016:** rewrite instructions to be clear and digestible 1b82778
* **excel-ex-022:** add explicit decompression step and clearer workflow a1cac39
* **excel-ex-026:** reorder workflow and end with icon insertion d185a1b
* **excel-ex-031:** rewrite unclear mixed text into actionable steps 25b03d0
* **excel-ex-032:** clarify coccinelle and Louis Braille image insertion e6e5e4d
* **excel-ex-033:** remove repeated decompression wording 30023ed
* **excel-ex-037:** remove enonce image and normalize download link roles 8a9880e
* **feedback:** align selected toggle colors 8fe8295
* **header:** corriger le lien accueil bureautique e2aa251
* **header:** corriger le retour vers l'accueil publie 565a4f7
* **home:** disable powerpoint access c359c1f
* **home:** hide powerpoint access aeb54f6
* **homepage:** display global version badge 8c35d9d
* **home:** reactivate powerpoint access 8c231a8
* **home:** reduce disabled powerpoint opacity 9f2255c
* **modal:** unifie et simplifie la fin d'exercice 334ba1e
* **modules:** link version badge to releases 4fab6ec
* **modules:** link version badge to releases 21fee96
* **modules:** persist release badge links d91b501
* **modules:** restaurer le bouton accueil bureautique 6baae3c
* **powerpoint:** align statement and result visuals in structured exercise data dfd3113
* **release:** run root npm commands through cmd on windows 3adb0f9
* **release:** support npm invocation on windows 3fd0b20
* **repo:** nettoie le backup et fiabilise le test html f3c1040
* **runtime:** corrige navigation descriptions et noms de telechargement fad074d
* **ui:** corrige l icone du selecteur de dossier 318113a
* **ui:** corrige les icones du menu utilisateur 2051715
* **user-setup:** clarify account picker label e45fb8e
* **ux:** affichage nom, étape lancement et reset section Préparer l'exercice cb59d55
* **word-ex-032:** add missing source zip dfd15e0
* **word-ex-033:** clarifie description et etapes 25a0c9c
* **word-ex-073:** add missing logo download 5dabe5b
* **word-mise-en-colonne:** corrige le rendu et enrichit les consignes 6dedbf9
* **word:** add missing image download 9d019c7
* **word:** add missing image download dacf1cd
* **word:** add missing image download 9535151
* **word:** add missing image download 84472c9
* **word:** add missing image download 8d1b1d4
* **word:** add missing image download for ex-081 2371bb2
* **word:** add missing secondary resource fb3f145
* **word:** add missing secondary resource 907b33f
* **word:** add missing secondary resource 249b667
* **word:** add missing secondary resource 1fed0c3
* **word:** add missing secondary resource 5fef045
* **word:** add missing secondary resource 212c72c
* **word:** add missing secondary resource 5e32189
* **word:** add missing secondary resource da87c1e
* **word:** ajuste les descriptions et etapes d'exercices 9d2fa0b
* **word:** keep only zip resource for ex-043 039bbb1
* **word:** refine font setup instructions for ex-039 a54bbc4
* **word:** remove invalid workfile for ex-047 243ca95
* **word:** remove invalid workfile for ex-076 10c9c04
* **word:** remove invalid workfile link ef8e8ea
* **word:** remove invalid workfile link 5b08394
* **word:** remove invalid workfile link 7185ee8
* **word:** remove invalid workfile links ba2c48e
* **word:** remove invalid workfile links bd263d0
* **word:** remove invalid workfile links 57f244b
* **word:** remove invalid workfile links 42150a1
* **word:** remove redundant workfile download mentions 8ad87b9
* **word:** repair broken instructions for ex-039 2b17558
* **word:** repair ex-039 encoding-safe font install step 3c187ef
* **word:** repair misencoded completion icon 3c3b0d3
* **word:** replace invalid workfile with download resource 0fa1067
* **word:** replace invalid workfile with download resource 6db5aa4
* **word:** replace repeated intro with default Word start steps for ex-076 af58b71
* **word:** restore proper accents in ex-039 font instructions 4b90a4b
* **word:** restore proper accents in ex-063 intro step f13bd79
* **word:** restore proper accents in ex-076 setup steps b6a9bbf
* **word:** set explicit single download label for ex-043 4823acb
* **workfile:** hide unusable open file button 507a385

## [1.20.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.7...v1.20.0) (2026-07-13)


### Features

* **assets:** support public drive download links ([70c3588](https://github.com/karma-yrb/ateliers-Bureautique/commit/70c3588586ee8e23ec444b2bb3235a80d59c9117))
* **availability:** add module and exercise activation overrides ([4efc581](https://github.com/karma-yrb/ateliers-Bureautique/commit/4efc58140c0faab68d850fe8eade10565b192165))
* **connected:** add deployment config, prefer server-backed user folders, and handle local/server progress conflicts ([52fd4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/52fd4f76c81dd68a45eee4534e86f07cbf0495c6))
* **connected:** add explicit local or server folder selection in user setup ([6fad7a2](https://github.com/karma-yrb/ateliers-Bureautique/commit/6fad7a2e1b2240c4bdca278984e9ce44bfd5e9d3))
* **connected:** clarify local and server folder actions in user setup ([12a32f3](https://github.com/karma-yrb/ateliers-Bureautique/commit/12a32f36b6ef6d487b38e7d6ab7791f52e9b61de))
* **connected:** guide local and server folder reuse in user setup ([11f82fe](https://github.com/karma-yrb/ateliers-Bureautique/commit/11f82fef1057f5aa0958b2cb7ed7b35aac726232))
* **core:** add exercise feedback and usability reports ([5db0fdb](https://github.com/karma-yrb/ateliers-Bureautique/commit/5db0fdb394d3f86b4c4be56ded3a40c6dd8d4d45))
* **header:** deplacer l'accueil bureautique dans le header ([50109fc](https://github.com/karma-yrb/ateliers-Bureautique/commit/50109fc5c1e87519350596edead3b0b31eedd139))
* **home:** refine landing page hero and enable PowerPoint ([c8261fb](https://github.com/karma-yrb/ateliers-Bureautique/commit/c8261fb968e333834906cc5978744948210a1d41))
* **modules:** ajouter le bouton accueil bureautique ([97fff79](https://github.com/karma-yrb/ateliers-Bureautique/commit/97fff799a2adb646f44c3f339130d9bcffd375a3))
* **powerpoint:** add powerpoint workshop ([ab2eebb](https://github.com/karma-yrb/ateliers-Bureautique/commit/ab2eebb2c6af3eb244d94b281712e243be6ecd5f))
* **theme:** personnalise l'identite visuelle des modules ([ac7c7b9](https://github.com/karma-yrb/ateliers-Bureautique/commit/ac7c7b931ce1e5856d48ea951eece20fe4b45a9d))


### Bug Fixes

* **deploy:** publish powerpoint page ([03f45c0](https://github.com/karma-yrb/ateliers-Bureautique/commit/03f45c09f46a823c104f519ea9df4f4baea95d43))
* **excel-ex-001:** add explicit captions for each result image ([3411f6e](https://github.com/karma-yrb/ateliers-Bureautique/commit/3411f6e29b035e84313dc719e608e1953eb58e36))
* **excel-ex-011:** harmonize steps into a single coherent list ([60bcc2f](https://github.com/karma-yrb/ateliers-Bureautique/commit/60bcc2f76859f8af8ac326a2a06355193a87cb6d))
* **excel-ex-016:** rewrite instructions to be clear and digestible ([1b82778](https://github.com/karma-yrb/ateliers-Bureautique/commit/1b82778c414b31062d3989599becc978340a53d7))
* **excel-ex-022:** add explicit decompression step and clearer workflow ([a1cac39](https://github.com/karma-yrb/ateliers-Bureautique/commit/a1cac3915940045e8816b16c5cc989f8761f4527))
* **excel-ex-026:** reorder workflow and end with icon insertion ([d185a1b](https://github.com/karma-yrb/ateliers-Bureautique/commit/d185a1b36e4a56734ec367bdd1cb7e91b4afcc90))
* **excel-ex-031:** rewrite unclear mixed text into actionable steps ([25b03d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/25b03d0c0dda624e16ebafc40837785c42625d43))
* **excel-ex-032:** clarify coccinelle and Louis Braille image insertion ([e6e5e4d](https://github.com/karma-yrb/ateliers-Bureautique/commit/e6e5e4d2ed103e0046f21286540acf7d02b60b6c))
* **excel-ex-033:** remove repeated decompression wording ([30023ed](https://github.com/karma-yrb/ateliers-Bureautique/commit/30023ed0845dffcec67b08606629d115654f0483))
* **excel-ex-037:** remove enonce image and normalize download link roles ([8a9880e](https://github.com/karma-yrb/ateliers-Bureautique/commit/8a9880e52d9b749cb82796f5f2247f4ab3715e69))
* **feedback:** align selected toggle colors ([8fe8295](https://github.com/karma-yrb/ateliers-Bureautique/commit/8fe8295b414b6bf58e1a1c5d38fc57845e8b898b))
* **header:** corriger le lien accueil bureautique ([e2aa251](https://github.com/karma-yrb/ateliers-Bureautique/commit/e2aa251be1b84b0b52e13eecef95bf44237923a9))
* **header:** corriger le retour vers l'accueil publie ([565a4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/565a4f74b9aab66da0ae191b3515e5333636bd74))
* **home:** disable powerpoint access ([c359c1f](https://github.com/karma-yrb/ateliers-Bureautique/commit/c359c1f86b4ba7a688fa169930b693c4a5858e15))
* **home:** hide powerpoint access ([aeb54f6](https://github.com/karma-yrb/ateliers-Bureautique/commit/aeb54f60d9599ad7643235f7cea843e4cae0703a))
* **homepage:** display global version badge ([8c35d9d](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c35d9deb38d8e6e737100df2260c6183d5d5e39))
* **home:** reactivate powerpoint access ([8c231a8](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c231a8df9d2690029e740b179d387b3c0ffa846))
* **home:** reduce disabled powerpoint opacity ([9f2255c](https://github.com/karma-yrb/ateliers-Bureautique/commit/9f2255ce946681515b2b7f804f656ca9b6e50cff))
* **modal:** unifie et simplifie la fin d'exercice ([334ba1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/334ba1e21d02ae259f897270a69ed5913c443201))
* **modules:** link version badge to releases ([4fab6ec](https://github.com/karma-yrb/ateliers-Bureautique/commit/4fab6ec72335fc7ef822b926fe3e33bc0d527f83))
* **modules:** link version badge to releases ([21fee96](https://github.com/karma-yrb/ateliers-Bureautique/commit/21fee96aee15ab353af4aed957768654408c226f))
* **modules:** persist release badge links ([d91b501](https://github.com/karma-yrb/ateliers-Bureautique/commit/d91b501802b2aad436cff05cbddb7c293ac2a592))
* **modules:** restaurer le bouton accueil bureautique ([6baae3c](https://github.com/karma-yrb/ateliers-Bureautique/commit/6baae3c0cdbc50310dbb4cb876d3c6abe997c9cd))
* **powerpoint:** align statement and result visuals in structured exercise data ([dfd3113](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd311327e2937e75e0731b8579dedb15ac66172))
* **release:** run root npm commands through cmd on windows ([3adb0f9](https://github.com/karma-yrb/ateliers-Bureautique/commit/3adb0f97055fe2656d741b4f5313f1cb01e694d1))
* **release:** support npm invocation on windows ([3fd0b20](https://github.com/karma-yrb/ateliers-Bureautique/commit/3fd0b20a544be9f0dc2cce6c58da1e950ea20b7d))
* **repo:** nettoie le backup et fiabilise le test html ([f3c1040](https://github.com/karma-yrb/ateliers-Bureautique/commit/f3c1040033d304bc63b5b9590a384efc8c727764))
* **runtime:** corrige navigation descriptions et noms de telechargement ([fad074d](https://github.com/karma-yrb/ateliers-Bureautique/commit/fad074d5cc7eae944ab8d64e46134f199e484d6e))
* **ui:** corrige l icone du selecteur de dossier ([318113a](https://github.com/karma-yrb/ateliers-Bureautique/commit/318113a7cc5a1f1ec4f305ff471f33572290f8c8))
* **ui:** corrige les icones du menu utilisateur ([2051715](https://github.com/karma-yrb/ateliers-Bureautique/commit/2051715c9d252ce88a39f45fd213b0345b70ad75))
* **user-setup:** clarify account picker label ([e45fb8e](https://github.com/karma-yrb/ateliers-Bureautique/commit/e45fb8e7aaf948ba54d91ee8d6baceb67fdbcb8f))
* **ux:** affichage nom, étape lancement et reset section Préparer l'exercice ([cb59d55](https://github.com/karma-yrb/ateliers-Bureautique/commit/cb59d551856a72978c85759630695b28e9afc17d))
* **word-ex-032:** add missing source zip ([dfd15e0](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd15e09c68d52a5e74ac746d17a2390d647cc29))
* **word-ex-033:** clarifie description et etapes ([25a0c9c](https://github.com/karma-yrb/ateliers-Bureautique/commit/25a0c9c149006a31657706ea2effaca8f242ec44))
* **word-ex-073:** add missing logo download ([5dabe5b](https://github.com/karma-yrb/ateliers-Bureautique/commit/5dabe5b2bf78aa1120782d7c482b8401370586ba))
* **word-mise-en-colonne:** corrige le rendu et enrichit les consignes ([6dedbf9](https://github.com/karma-yrb/ateliers-Bureautique/commit/6dedbf97b578e2ead0b9a00372c26cf035045df4))
* **word:** add missing image download ([9d019c7](https://github.com/karma-yrb/ateliers-Bureautique/commit/9d019c78392b41dc4c0c4370ab5c1bed1d111fc3))
* **word:** add missing image download ([dacf1cd](https://github.com/karma-yrb/ateliers-Bureautique/commit/dacf1cdf3b6baf6bfaf97af4f3115920c8e8dc75))
* **word:** add missing image download ([9535151](https://github.com/karma-yrb/ateliers-Bureautique/commit/9535151b4abf43afa3d4c34b51cfab3942558db4))
* **word:** add missing image download ([84472c9](https://github.com/karma-yrb/ateliers-Bureautique/commit/84472c92e010b32a7fef5cbe73856fdfdb327440))
* **word:** add missing image download ([8d1b1d4](https://github.com/karma-yrb/ateliers-Bureautique/commit/8d1b1d4d2052433574a2982bbe0d4598add28393))
* **word:** add missing image download for ex-081 ([2371bb2](https://github.com/karma-yrb/ateliers-Bureautique/commit/2371bb2f3a252fe6c457da714915cc28747c0f96))
* **word:** add missing secondary resource ([fb3f145](https://github.com/karma-yrb/ateliers-Bureautique/commit/fb3f1455fd18b5e13c93e134029ab1323bbea8f9))
* **word:** add missing secondary resource ([907b33f](https://github.com/karma-yrb/ateliers-Bureautique/commit/907b33f87bf1b66efec42f4d4462b0f83d1cb7d5))
* **word:** add missing secondary resource ([249b667](https://github.com/karma-yrb/ateliers-Bureautique/commit/249b667d194b895cc8645ec14c4c3e90655fbe8d))
* **word:** add missing secondary resource ([1fed0c3](https://github.com/karma-yrb/ateliers-Bureautique/commit/1fed0c3faece2969961b3a385a494a0a01e55608))
* **word:** add missing secondary resource ([5fef045](https://github.com/karma-yrb/ateliers-Bureautique/commit/5fef0451074d970169a8219a9855dac3e3c7e91f))
* **word:** add missing secondary resource ([212c72c](https://github.com/karma-yrb/ateliers-Bureautique/commit/212c72c4cf74b9d149eb3f709d18bf24d4693404))
* **word:** add missing secondary resource ([5e32189](https://github.com/karma-yrb/ateliers-Bureautique/commit/5e3218978b58a63f540e0fe50dd7d5348615c9f8))
* **word:** add missing secondary resource ([da87c1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/da87c1e7dee51e69dd2f92e072108ade1f932d0f))
* **word:** ajuste les descriptions et etapes d'exercices ([9d2fa0b](https://github.com/karma-yrb/ateliers-Bureautique/commit/9d2fa0b9e238675f566e2860222188e9244a8430))
* **word:** keep only zip resource for ex-043 ([039bbb1](https://github.com/karma-yrb/ateliers-Bureautique/commit/039bbb197a4a485b62adaa6efe6428d852f1c81d))
* **word:** refine font setup instructions for ex-039 ([a54bbc4](https://github.com/karma-yrb/ateliers-Bureautique/commit/a54bbc4095c8eef4924cbb0b7613560883fbf7b4))
* **word:** remove invalid workfile for ex-047 ([243ca95](https://github.com/karma-yrb/ateliers-Bureautique/commit/243ca95a2767ee6b8d918501fd0d559cfe16a35d))
* **word:** remove invalid workfile for ex-076 ([10c9c04](https://github.com/karma-yrb/ateliers-Bureautique/commit/10c9c046613554675fcb37cc2716497bf6a60c74))
* **word:** remove invalid workfile link ([ef8e8ea](https://github.com/karma-yrb/ateliers-Bureautique/commit/ef8e8eabf5486d0822309cda60e5b60bc7bcdab1))
* **word:** remove invalid workfile link ([5b08394](https://github.com/karma-yrb/ateliers-Bureautique/commit/5b083940d23a311d8917e528d182e9dcf603598e))
* **word:** remove invalid workfile link ([7185ee8](https://github.com/karma-yrb/ateliers-Bureautique/commit/7185ee874d8d5edfbfc49559d9b1daceca6d6cc8))
* **word:** remove invalid workfile links ([ba2c48e](https://github.com/karma-yrb/ateliers-Bureautique/commit/ba2c48e89989ab3d5931bfdfa329853e06f5d58c))
* **word:** remove invalid workfile links ([bd263d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/bd263d0e588bc7cf899e1b22727de42df0147a7e))
* **word:** remove invalid workfile links ([57f244b](https://github.com/karma-yrb/ateliers-Bureautique/commit/57f244bedb580eda1404ae9744cf423719f75a29))
* **word:** remove invalid workfile links ([42150a1](https://github.com/karma-yrb/ateliers-Bureautique/commit/42150a1c7e04180ea9710404f97723c8e5f83936))
* **word:** remove redundant workfile download mentions ([8ad87b9](https://github.com/karma-yrb/ateliers-Bureautique/commit/8ad87b98bb7e72aee0b08355a7c3265844f93394))
* **word:** repair broken instructions for ex-039 ([2b17558](https://github.com/karma-yrb/ateliers-Bureautique/commit/2b175588d11fab2e95650ce7116ee19a01d78503))
* **word:** repair ex-039 encoding-safe font install step ([3c187ef](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c187ef613ce3e9dc44a5af2b8ae7f6a8470e5ac))
* **word:** repair misencoded completion icon ([3c3b0d3](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c3b0d3442fdba11927e2a96147444911f1e6f35))
* **word:** replace invalid workfile with download resource ([0fa1067](https://github.com/karma-yrb/ateliers-Bureautique/commit/0fa106764f548f0b91b3a99573d10977d07b110b))
* **word:** replace invalid workfile with download resource ([6db5aa4](https://github.com/karma-yrb/ateliers-Bureautique/commit/6db5aa42f3cbcb01c23395c79f7bc48a052d42f0))
* **word:** replace repeated intro with default Word start steps for ex-076 ([af58b71](https://github.com/karma-yrb/ateliers-Bureautique/commit/af58b7193643980dc441fa3e5bc5a47f7115f862))
* **word:** restore proper accents in ex-039 font instructions ([4b90a4b](https://github.com/karma-yrb/ateliers-Bureautique/commit/4b90a4bb1c9c0a96105a7804a8382683fd55c1e9))
* **word:** restore proper accents in ex-063 intro step ([f13bd79](https://github.com/karma-yrb/ateliers-Bureautique/commit/f13bd79c5f368f0236b2f1f232c52d675388b93d))
* **word:** restore proper accents in ex-076 setup steps ([b6a9bbf](https://github.com/karma-yrb/ateliers-Bureautique/commit/b6a9bbf1f5e11519f21c8cdcfedd3f1d4394ae6e))
* **word:** set explicit single download label for ex-043 ([4823acb](https://github.com/karma-yrb/ateliers-Bureautique/commit/4823acb1256b9a9bce84883e4a1a3c9d4d84ef9f))
* **workfile:** hide unusable open file button ([507a385](https://github.com/karma-yrb/ateliers-Bureautique/commit/507a3851b8d619e52429c401824ba82b0285bbbc))

## [1.19.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.7...v1.19.0) (2026-07-10)


### Features

* **availability:** add module and exercise activation overrides ([4efc581](https://github.com/karma-yrb/ateliers-Bureautique/commit/4efc58140c0faab68d850fe8eade10565b192165))
* **connected:** add deployment config, prefer server-backed user folders, and handle local/server progress conflicts ([52fd4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/52fd4f76c81dd68a45eee4534e86f07cbf0495c6))
* **connected:** add explicit local or server folder selection in user setup ([6fad7a2](https://github.com/karma-yrb/ateliers-Bureautique/commit/6fad7a2e1b2240c4bdca278984e9ce44bfd5e9d3))
* **connected:** clarify local and server folder actions in user setup ([12a32f3](https://github.com/karma-yrb/ateliers-Bureautique/commit/12a32f36b6ef6d487b38e7d6ab7791f52e9b61de))
* **connected:** guide local and server folder reuse in user setup ([11f82fe](https://github.com/karma-yrb/ateliers-Bureautique/commit/11f82fef1057f5aa0958b2cb7ed7b35aac726232))
* **core:** add exercise feedback and usability reports ([5db0fdb](https://github.com/karma-yrb/ateliers-Bureautique/commit/5db0fdb394d3f86b4c4be56ded3a40c6dd8d4d45))
* **header:** deplacer l'accueil bureautique dans le header ([50109fc](https://github.com/karma-yrb/ateliers-Bureautique/commit/50109fc5c1e87519350596edead3b0b31eedd139))
* **home:** refine landing page hero and enable PowerPoint ([c8261fb](https://github.com/karma-yrb/ateliers-Bureautique/commit/c8261fb968e333834906cc5978744948210a1d41))
* **modules:** ajouter le bouton accueil bureautique ([97fff79](https://github.com/karma-yrb/ateliers-Bureautique/commit/97fff799a2adb646f44c3f339130d9bcffd375a3))
* **powerpoint:** add powerpoint workshop ([ab2eebb](https://github.com/karma-yrb/ateliers-Bureautique/commit/ab2eebb2c6af3eb244d94b281712e243be6ecd5f))
* **theme:** personnalise l'identite visuelle des modules ([ac7c7b9](https://github.com/karma-yrb/ateliers-Bureautique/commit/ac7c7b931ce1e5856d48ea951eece20fe4b45a9d))


### Bug Fixes

* **deploy:** publish powerpoint page ([03f45c0](https://github.com/karma-yrb/ateliers-Bureautique/commit/03f45c09f46a823c104f519ea9df4f4baea95d43))
* **excel-ex-001:** add explicit captions for each result image ([3411f6e](https://github.com/karma-yrb/ateliers-Bureautique/commit/3411f6e29b035e84313dc719e608e1953eb58e36))
* **excel-ex-011:** harmonize steps into a single coherent list ([60bcc2f](https://github.com/karma-yrb/ateliers-Bureautique/commit/60bcc2f76859f8af8ac326a2a06355193a87cb6d))
* **excel-ex-016:** rewrite instructions to be clear and digestible ([1b82778](https://github.com/karma-yrb/ateliers-Bureautique/commit/1b82778c414b31062d3989599becc978340a53d7))
* **excel-ex-022:** add explicit decompression step and clearer workflow ([a1cac39](https://github.com/karma-yrb/ateliers-Bureautique/commit/a1cac3915940045e8816b16c5cc989f8761f4527))
* **excel-ex-026:** reorder workflow and end with icon insertion ([d185a1b](https://github.com/karma-yrb/ateliers-Bureautique/commit/d185a1b36e4a56734ec367bdd1cb7e91b4afcc90))
* **excel-ex-031:** rewrite unclear mixed text into actionable steps ([25b03d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/25b03d0c0dda624e16ebafc40837785c42625d43))
* **excel-ex-032:** clarify coccinelle and Louis Braille image insertion ([e6e5e4d](https://github.com/karma-yrb/ateliers-Bureautique/commit/e6e5e4d2ed103e0046f21286540acf7d02b60b6c))
* **excel-ex-033:** remove repeated decompression wording ([30023ed](https://github.com/karma-yrb/ateliers-Bureautique/commit/30023ed0845dffcec67b08606629d115654f0483))
* **excel-ex-037:** remove enonce image and normalize download link roles ([8a9880e](https://github.com/karma-yrb/ateliers-Bureautique/commit/8a9880e52d9b749cb82796f5f2247f4ab3715e69))
* **feedback:** align selected toggle colors ([8fe8295](https://github.com/karma-yrb/ateliers-Bureautique/commit/8fe8295b414b6bf58e1a1c5d38fc57845e8b898b))
* **header:** corriger le lien accueil bureautique ([e2aa251](https://github.com/karma-yrb/ateliers-Bureautique/commit/e2aa251be1b84b0b52e13eecef95bf44237923a9))
* **header:** corriger le retour vers l'accueil publie ([565a4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/565a4f74b9aab66da0ae191b3515e5333636bd74))
* **home:** disable powerpoint access ([c359c1f](https://github.com/karma-yrb/ateliers-Bureautique/commit/c359c1f86b4ba7a688fa169930b693c4a5858e15))
* **home:** hide powerpoint access ([aeb54f6](https://github.com/karma-yrb/ateliers-Bureautique/commit/aeb54f60d9599ad7643235f7cea843e4cae0703a))
* **homepage:** display global version badge ([8c35d9d](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c35d9deb38d8e6e737100df2260c6183d5d5e39))
* **home:** reactivate powerpoint access ([8c231a8](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c231a8df9d2690029e740b179d387b3c0ffa846))
* **home:** reduce disabled powerpoint opacity ([9f2255c](https://github.com/karma-yrb/ateliers-Bureautique/commit/9f2255ce946681515b2b7f804f656ca9b6e50cff))
* **modal:** unifie et simplifie la fin d'exercice ([334ba1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/334ba1e21d02ae259f897270a69ed5913c443201))
* **modules:** link version badge to releases ([4fab6ec](https://github.com/karma-yrb/ateliers-Bureautique/commit/4fab6ec72335fc7ef822b926fe3e33bc0d527f83))
* **modules:** link version badge to releases ([21fee96](https://github.com/karma-yrb/ateliers-Bureautique/commit/21fee96aee15ab353af4aed957768654408c226f))
* **modules:** persist release badge links ([d91b501](https://github.com/karma-yrb/ateliers-Bureautique/commit/d91b501802b2aad436cff05cbddb7c293ac2a592))
* **modules:** restaurer le bouton accueil bureautique ([6baae3c](https://github.com/karma-yrb/ateliers-Bureautique/commit/6baae3c0cdbc50310dbb4cb876d3c6abe997c9cd))
* **powerpoint:** align statement and result visuals in structured exercise data ([dfd3113](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd311327e2937e75e0731b8579dedb15ac66172))
* **release:** run root npm commands through cmd on windows ([3adb0f9](https://github.com/karma-yrb/ateliers-Bureautique/commit/3adb0f97055fe2656d741b4f5313f1cb01e694d1))
* **release:** support npm invocation on windows ([3fd0b20](https://github.com/karma-yrb/ateliers-Bureautique/commit/3fd0b20a544be9f0dc2cce6c58da1e950ea20b7d))
* **repo:** nettoie le backup et fiabilise le test html ([f3c1040](https://github.com/karma-yrb/ateliers-Bureautique/commit/f3c1040033d304bc63b5b9590a384efc8c727764))
* **runtime:** corrige navigation descriptions et noms de telechargement ([fad074d](https://github.com/karma-yrb/ateliers-Bureautique/commit/fad074d5cc7eae944ab8d64e46134f199e484d6e))
* **ui:** corrige l icone du selecteur de dossier ([318113a](https://github.com/karma-yrb/ateliers-Bureautique/commit/318113a7cc5a1f1ec4f305ff471f33572290f8c8))
* **ui:** corrige les icones du menu utilisateur ([2051715](https://github.com/karma-yrb/ateliers-Bureautique/commit/2051715c9d252ce88a39f45fd213b0345b70ad75))
* **user-setup:** clarify account picker label ([e45fb8e](https://github.com/karma-yrb/ateliers-Bureautique/commit/e45fb8e7aaf948ba54d91ee8d6baceb67fdbcb8f))
* **ux:** affichage nom, étape lancement et reset section Préparer l'exercice ([cb59d55](https://github.com/karma-yrb/ateliers-Bureautique/commit/cb59d551856a72978c85759630695b28e9afc17d))
* **word-ex-032:** add missing source zip ([dfd15e0](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd15e09c68d52a5e74ac746d17a2390d647cc29))
* **word-ex-033:** clarifie description et etapes ([25a0c9c](https://github.com/karma-yrb/ateliers-Bureautique/commit/25a0c9c149006a31657706ea2effaca8f242ec44))
* **word-ex-073:** add missing logo download ([5dabe5b](https://github.com/karma-yrb/ateliers-Bureautique/commit/5dabe5b2bf78aa1120782d7c482b8401370586ba))
* **word-mise-en-colonne:** corrige le rendu et enrichit les consignes ([6dedbf9](https://github.com/karma-yrb/ateliers-Bureautique/commit/6dedbf97b578e2ead0b9a00372c26cf035045df4))
* **word:** add missing image download ([9d019c7](https://github.com/karma-yrb/ateliers-Bureautique/commit/9d019c78392b41dc4c0c4370ab5c1bed1d111fc3))
* **word:** add missing image download ([dacf1cd](https://github.com/karma-yrb/ateliers-Bureautique/commit/dacf1cdf3b6baf6bfaf97af4f3115920c8e8dc75))
* **word:** add missing image download ([9535151](https://github.com/karma-yrb/ateliers-Bureautique/commit/9535151b4abf43afa3d4c34b51cfab3942558db4))
* **word:** add missing image download ([84472c9](https://github.com/karma-yrb/ateliers-Bureautique/commit/84472c92e010b32a7fef5cbe73856fdfdb327440))
* **word:** add missing image download ([8d1b1d4](https://github.com/karma-yrb/ateliers-Bureautique/commit/8d1b1d4d2052433574a2982bbe0d4598add28393))
* **word:** add missing image download for ex-081 ([2371bb2](https://github.com/karma-yrb/ateliers-Bureautique/commit/2371bb2f3a252fe6c457da714915cc28747c0f96))
* **word:** add missing secondary resource ([fb3f145](https://github.com/karma-yrb/ateliers-Bureautique/commit/fb3f1455fd18b5e13c93e134029ab1323bbea8f9))
* **word:** add missing secondary resource ([907b33f](https://github.com/karma-yrb/ateliers-Bureautique/commit/907b33f87bf1b66efec42f4d4462b0f83d1cb7d5))
* **word:** add missing secondary resource ([249b667](https://github.com/karma-yrb/ateliers-Bureautique/commit/249b667d194b895cc8645ec14c4c3e90655fbe8d))
* **word:** add missing secondary resource ([1fed0c3](https://github.com/karma-yrb/ateliers-Bureautique/commit/1fed0c3faece2969961b3a385a494a0a01e55608))
* **word:** add missing secondary resource ([5fef045](https://github.com/karma-yrb/ateliers-Bureautique/commit/5fef0451074d970169a8219a9855dac3e3c7e91f))
* **word:** add missing secondary resource ([212c72c](https://github.com/karma-yrb/ateliers-Bureautique/commit/212c72c4cf74b9d149eb3f709d18bf24d4693404))
* **word:** add missing secondary resource ([5e32189](https://github.com/karma-yrb/ateliers-Bureautique/commit/5e3218978b58a63f540e0fe50dd7d5348615c9f8))
* **word:** add missing secondary resource ([da87c1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/da87c1e7dee51e69dd2f92e072108ade1f932d0f))
* **word:** ajuste les descriptions et etapes d'exercices ([9d2fa0b](https://github.com/karma-yrb/ateliers-Bureautique/commit/9d2fa0b9e238675f566e2860222188e9244a8430))
* **word:** keep only zip resource for ex-043 ([039bbb1](https://github.com/karma-yrb/ateliers-Bureautique/commit/039bbb197a4a485b62adaa6efe6428d852f1c81d))
* **word:** refine font setup instructions for ex-039 ([a54bbc4](https://github.com/karma-yrb/ateliers-Bureautique/commit/a54bbc4095c8eef4924cbb0b7613560883fbf7b4))
* **word:** remove invalid workfile for ex-047 ([243ca95](https://github.com/karma-yrb/ateliers-Bureautique/commit/243ca95a2767ee6b8d918501fd0d559cfe16a35d))
* **word:** remove invalid workfile for ex-076 ([10c9c04](https://github.com/karma-yrb/ateliers-Bureautique/commit/10c9c046613554675fcb37cc2716497bf6a60c74))
* **word:** remove invalid workfile link ([ef8e8ea](https://github.com/karma-yrb/ateliers-Bureautique/commit/ef8e8eabf5486d0822309cda60e5b60bc7bcdab1))
* **word:** remove invalid workfile link ([5b08394](https://github.com/karma-yrb/ateliers-Bureautique/commit/5b083940d23a311d8917e528d182e9dcf603598e))
* **word:** remove invalid workfile link ([7185ee8](https://github.com/karma-yrb/ateliers-Bureautique/commit/7185ee874d8d5edfbfc49559d9b1daceca6d6cc8))
* **word:** remove invalid workfile links ([ba2c48e](https://github.com/karma-yrb/ateliers-Bureautique/commit/ba2c48e89989ab3d5931bfdfa329853e06f5d58c))
* **word:** remove invalid workfile links ([bd263d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/bd263d0e588bc7cf899e1b22727de42df0147a7e))
* **word:** remove invalid workfile links ([57f244b](https://github.com/karma-yrb/ateliers-Bureautique/commit/57f244bedb580eda1404ae9744cf423719f75a29))
* **word:** remove invalid workfile links ([42150a1](https://github.com/karma-yrb/ateliers-Bureautique/commit/42150a1c7e04180ea9710404f97723c8e5f83936))
* **word:** remove redundant workfile download mentions ([8ad87b9](https://github.com/karma-yrb/ateliers-Bureautique/commit/8ad87b98bb7e72aee0b08355a7c3265844f93394))
* **word:** repair broken instructions for ex-039 ([2b17558](https://github.com/karma-yrb/ateliers-Bureautique/commit/2b175588d11fab2e95650ce7116ee19a01d78503))
* **word:** repair ex-039 encoding-safe font install step ([3c187ef](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c187ef613ce3e9dc44a5af2b8ae7f6a8470e5ac))
* **word:** repair misencoded completion icon ([3c3b0d3](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c3b0d3442fdba11927e2a96147444911f1e6f35))
* **word:** replace invalid workfile with download resource ([0fa1067](https://github.com/karma-yrb/ateliers-Bureautique/commit/0fa106764f548f0b91b3a99573d10977d07b110b))
* **word:** replace invalid workfile with download resource ([6db5aa4](https://github.com/karma-yrb/ateliers-Bureautique/commit/6db5aa42f3cbcb01c23395c79f7bc48a052d42f0))
* **word:** replace repeated intro with default Word start steps for ex-076 ([af58b71](https://github.com/karma-yrb/ateliers-Bureautique/commit/af58b7193643980dc441fa3e5bc5a47f7115f862))
* **word:** restore proper accents in ex-039 font instructions ([4b90a4b](https://github.com/karma-yrb/ateliers-Bureautique/commit/4b90a4bb1c9c0a96105a7804a8382683fd55c1e9))
* **word:** restore proper accents in ex-063 intro step ([f13bd79](https://github.com/karma-yrb/ateliers-Bureautique/commit/f13bd79c5f368f0236b2f1f232c52d675388b93d))
* **word:** restore proper accents in ex-076 setup steps ([b6a9bbf](https://github.com/karma-yrb/ateliers-Bureautique/commit/b6a9bbf1f5e11519f21c8cdcfedd3f1d4394ae6e))
* **word:** set explicit single download label for ex-043 ([4823acb](https://github.com/karma-yrb/ateliers-Bureautique/commit/4823acb1256b9a9bce84883e4a1a3c9d4d84ef9f))
* **workfile:** hide unusable open file button ([507a385](https://github.com/karma-yrb/ateliers-Bureautique/commit/507a3851b8d619e52429c401824ba82b0285bbbc))

## [1.18.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.7...v1.18.0) (2026-07-10)


### Features

* **availability:** add module and exercise activation overrides ([4efc581](https://github.com/karma-yrb/ateliers-Bureautique/commit/4efc58140c0faab68d850fe8eade10565b192165))
* **connected:** add deployment config, prefer server-backed user folders, and handle local/server progress conflicts ([52fd4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/52fd4f76c81dd68a45eee4534e86f07cbf0495c6))
* **connected:** add explicit local or server folder selection in user setup ([6fad7a2](https://github.com/karma-yrb/ateliers-Bureautique/commit/6fad7a2e1b2240c4bdca278984e9ce44bfd5e9d3))
* **connected:** clarify local and server folder actions in user setup ([12a32f3](https://github.com/karma-yrb/ateliers-Bureautique/commit/12a32f36b6ef6d487b38e7d6ab7791f52e9b61de))
* **connected:** guide local and server folder reuse in user setup ([11f82fe](https://github.com/karma-yrb/ateliers-Bureautique/commit/11f82fef1057f5aa0958b2cb7ed7b35aac726232))
* **core:** add exercise feedback and usability reports ([5db0fdb](https://github.com/karma-yrb/ateliers-Bureautique/commit/5db0fdb394d3f86b4c4be56ded3a40c6dd8d4d45))
* **header:** deplacer l'accueil bureautique dans le header ([50109fc](https://github.com/karma-yrb/ateliers-Bureautique/commit/50109fc5c1e87519350596edead3b0b31eedd139))
* **home:** refine landing page hero and enable PowerPoint ([c8261fb](https://github.com/karma-yrb/ateliers-Bureautique/commit/c8261fb968e333834906cc5978744948210a1d41))
* **modules:** ajouter le bouton accueil bureautique ([97fff79](https://github.com/karma-yrb/ateliers-Bureautique/commit/97fff799a2adb646f44c3f339130d9bcffd375a3))
* **powerpoint:** add powerpoint workshop ([ab2eebb](https://github.com/karma-yrb/ateliers-Bureautique/commit/ab2eebb2c6af3eb244d94b281712e243be6ecd5f))
* **theme:** personnalise l'identite visuelle des modules ([ac7c7b9](https://github.com/karma-yrb/ateliers-Bureautique/commit/ac7c7b931ce1e5856d48ea951eece20fe4b45a9d))


### Bug Fixes

* **deploy:** publish powerpoint page ([03f45c0](https://github.com/karma-yrb/ateliers-Bureautique/commit/03f45c09f46a823c104f519ea9df4f4baea95d43))
* **excel-ex-001:** add explicit captions for each result image ([3411f6e](https://github.com/karma-yrb/ateliers-Bureautique/commit/3411f6e29b035e84313dc719e608e1953eb58e36))
* **excel-ex-011:** harmonize steps into a single coherent list ([60bcc2f](https://github.com/karma-yrb/ateliers-Bureautique/commit/60bcc2f76859f8af8ac326a2a06355193a87cb6d))
* **excel-ex-016:** rewrite instructions to be clear and digestible ([1b82778](https://github.com/karma-yrb/ateliers-Bureautique/commit/1b82778c414b31062d3989599becc978340a53d7))
* **excel-ex-022:** add explicit decompression step and clearer workflow ([a1cac39](https://github.com/karma-yrb/ateliers-Bureautique/commit/a1cac3915940045e8816b16c5cc989f8761f4527))
* **excel-ex-026:** reorder workflow and end with icon insertion ([d185a1b](https://github.com/karma-yrb/ateliers-Bureautique/commit/d185a1b36e4a56734ec367bdd1cb7e91b4afcc90))
* **excel-ex-031:** rewrite unclear mixed text into actionable steps ([25b03d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/25b03d0c0dda624e16ebafc40837785c42625d43))
* **excel-ex-032:** clarify coccinelle and Louis Braille image insertion ([e6e5e4d](https://github.com/karma-yrb/ateliers-Bureautique/commit/e6e5e4d2ed103e0046f21286540acf7d02b60b6c))
* **excel-ex-033:** remove repeated decompression wording ([30023ed](https://github.com/karma-yrb/ateliers-Bureautique/commit/30023ed0845dffcec67b08606629d115654f0483))
* **excel-ex-037:** remove enonce image and normalize download link roles ([8a9880e](https://github.com/karma-yrb/ateliers-Bureautique/commit/8a9880e52d9b749cb82796f5f2247f4ab3715e69))
* **feedback:** align selected toggle colors ([8fe8295](https://github.com/karma-yrb/ateliers-Bureautique/commit/8fe8295b414b6bf58e1a1c5d38fc57845e8b898b))
* **header:** corriger le lien accueil bureautique ([e2aa251](https://github.com/karma-yrb/ateliers-Bureautique/commit/e2aa251be1b84b0b52e13eecef95bf44237923a9))
* **header:** corriger le retour vers l'accueil publie ([565a4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/565a4f74b9aab66da0ae191b3515e5333636bd74))
* **home:** disable powerpoint access ([c359c1f](https://github.com/karma-yrb/ateliers-Bureautique/commit/c359c1f86b4ba7a688fa169930b693c4a5858e15))
* **home:** hide powerpoint access ([aeb54f6](https://github.com/karma-yrb/ateliers-Bureautique/commit/aeb54f60d9599ad7643235f7cea843e4cae0703a))
* **homepage:** display global version badge ([8c35d9d](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c35d9deb38d8e6e737100df2260c6183d5d5e39))
* **home:** reactivate powerpoint access ([8c231a8](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c231a8df9d2690029e740b179d387b3c0ffa846))
* **home:** reduce disabled powerpoint opacity ([9f2255c](https://github.com/karma-yrb/ateliers-Bureautique/commit/9f2255ce946681515b2b7f804f656ca9b6e50cff))
* **modal:** unifie et simplifie la fin d'exercice ([334ba1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/334ba1e21d02ae259f897270a69ed5913c443201))
* **modules:** link version badge to releases ([4fab6ec](https://github.com/karma-yrb/ateliers-Bureautique/commit/4fab6ec72335fc7ef822b926fe3e33bc0d527f83))
* **modules:** link version badge to releases ([21fee96](https://github.com/karma-yrb/ateliers-Bureautique/commit/21fee96aee15ab353af4aed957768654408c226f))
* **modules:** persist release badge links ([d91b501](https://github.com/karma-yrb/ateliers-Bureautique/commit/d91b501802b2aad436cff05cbddb7c293ac2a592))
* **modules:** restaurer le bouton accueil bureautique ([6baae3c](https://github.com/karma-yrb/ateliers-Bureautique/commit/6baae3c0cdbc50310dbb4cb876d3c6abe997c9cd))
* **powerpoint:** align statement and result visuals in structured exercise data ([dfd3113](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd311327e2937e75e0731b8579dedb15ac66172))
* **release:** run root npm commands through cmd on windows ([3adb0f9](https://github.com/karma-yrb/ateliers-Bureautique/commit/3adb0f97055fe2656d741b4f5313f1cb01e694d1))
* **release:** support npm invocation on windows ([3fd0b20](https://github.com/karma-yrb/ateliers-Bureautique/commit/3fd0b20a544be9f0dc2cce6c58da1e950ea20b7d))
* **repo:** nettoie le backup et fiabilise le test html ([f3c1040](https://github.com/karma-yrb/ateliers-Bureautique/commit/f3c1040033d304bc63b5b9590a384efc8c727764))
* **ui:** corrige l icone du selecteur de dossier ([318113a](https://github.com/karma-yrb/ateliers-Bureautique/commit/318113a7cc5a1f1ec4f305ff471f33572290f8c8))
* **ui:** corrige les icones du menu utilisateur ([2051715](https://github.com/karma-yrb/ateliers-Bureautique/commit/2051715c9d252ce88a39f45fd213b0345b70ad75))
* **user-setup:** clarify account picker label ([e45fb8e](https://github.com/karma-yrb/ateliers-Bureautique/commit/e45fb8e7aaf948ba54d91ee8d6baceb67fdbcb8f))
* **ux:** affichage nom, étape lancement et reset section Préparer l'exercice ([cb59d55](https://github.com/karma-yrb/ateliers-Bureautique/commit/cb59d551856a72978c85759630695b28e9afc17d))
* **word-ex-032:** add missing source zip ([dfd15e0](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd15e09c68d52a5e74ac746d17a2390d647cc29))
* **word-ex-033:** clarifie description et etapes ([25a0c9c](https://github.com/karma-yrb/ateliers-Bureautique/commit/25a0c9c149006a31657706ea2effaca8f242ec44))
* **word-ex-073:** add missing logo download ([5dabe5b](https://github.com/karma-yrb/ateliers-Bureautique/commit/5dabe5b2bf78aa1120782d7c482b8401370586ba))
* **word-mise-en-colonne:** corrige le rendu et enrichit les consignes ([6dedbf9](https://github.com/karma-yrb/ateliers-Bureautique/commit/6dedbf97b578e2ead0b9a00372c26cf035045df4))
* **word:** add missing image download ([9d019c7](https://github.com/karma-yrb/ateliers-Bureautique/commit/9d019c78392b41dc4c0c4370ab5c1bed1d111fc3))
* **word:** add missing image download ([dacf1cd](https://github.com/karma-yrb/ateliers-Bureautique/commit/dacf1cdf3b6baf6bfaf97af4f3115920c8e8dc75))
* **word:** add missing image download ([9535151](https://github.com/karma-yrb/ateliers-Bureautique/commit/9535151b4abf43afa3d4c34b51cfab3942558db4))
* **word:** add missing image download ([84472c9](https://github.com/karma-yrb/ateliers-Bureautique/commit/84472c92e010b32a7fef5cbe73856fdfdb327440))
* **word:** add missing image download ([8d1b1d4](https://github.com/karma-yrb/ateliers-Bureautique/commit/8d1b1d4d2052433574a2982bbe0d4598add28393))
* **word:** add missing image download for ex-081 ([2371bb2](https://github.com/karma-yrb/ateliers-Bureautique/commit/2371bb2f3a252fe6c457da714915cc28747c0f96))
* **word:** add missing secondary resource ([fb3f145](https://github.com/karma-yrb/ateliers-Bureautique/commit/fb3f1455fd18b5e13c93e134029ab1323bbea8f9))
* **word:** add missing secondary resource ([907b33f](https://github.com/karma-yrb/ateliers-Bureautique/commit/907b33f87bf1b66efec42f4d4462b0f83d1cb7d5))
* **word:** add missing secondary resource ([249b667](https://github.com/karma-yrb/ateliers-Bureautique/commit/249b667d194b895cc8645ec14c4c3e90655fbe8d))
* **word:** add missing secondary resource ([1fed0c3](https://github.com/karma-yrb/ateliers-Bureautique/commit/1fed0c3faece2969961b3a385a494a0a01e55608))
* **word:** add missing secondary resource ([5fef045](https://github.com/karma-yrb/ateliers-Bureautique/commit/5fef0451074d970169a8219a9855dac3e3c7e91f))
* **word:** add missing secondary resource ([212c72c](https://github.com/karma-yrb/ateliers-Bureautique/commit/212c72c4cf74b9d149eb3f709d18bf24d4693404))
* **word:** add missing secondary resource ([5e32189](https://github.com/karma-yrb/ateliers-Bureautique/commit/5e3218978b58a63f540e0fe50dd7d5348615c9f8))
* **word:** add missing secondary resource ([da87c1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/da87c1e7dee51e69dd2f92e072108ade1f932d0f))
* **word:** ajuste les descriptions et etapes d'exercices ([9d2fa0b](https://github.com/karma-yrb/ateliers-Bureautique/commit/9d2fa0b9e238675f566e2860222188e9244a8430))
* **word:** keep only zip resource for ex-043 ([039bbb1](https://github.com/karma-yrb/ateliers-Bureautique/commit/039bbb197a4a485b62adaa6efe6428d852f1c81d))
* **word:** refine font setup instructions for ex-039 ([a54bbc4](https://github.com/karma-yrb/ateliers-Bureautique/commit/a54bbc4095c8eef4924cbb0b7613560883fbf7b4))
* **word:** remove invalid workfile for ex-047 ([243ca95](https://github.com/karma-yrb/ateliers-Bureautique/commit/243ca95a2767ee6b8d918501fd0d559cfe16a35d))
* **word:** remove invalid workfile for ex-076 ([10c9c04](https://github.com/karma-yrb/ateliers-Bureautique/commit/10c9c046613554675fcb37cc2716497bf6a60c74))
* **word:** remove invalid workfile link ([ef8e8ea](https://github.com/karma-yrb/ateliers-Bureautique/commit/ef8e8eabf5486d0822309cda60e5b60bc7bcdab1))
* **word:** remove invalid workfile link ([5b08394](https://github.com/karma-yrb/ateliers-Bureautique/commit/5b083940d23a311d8917e528d182e9dcf603598e))
* **word:** remove invalid workfile link ([7185ee8](https://github.com/karma-yrb/ateliers-Bureautique/commit/7185ee874d8d5edfbfc49559d9b1daceca6d6cc8))
* **word:** remove invalid workfile links ([ba2c48e](https://github.com/karma-yrb/ateliers-Bureautique/commit/ba2c48e89989ab3d5931bfdfa329853e06f5d58c))
* **word:** remove invalid workfile links ([bd263d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/bd263d0e588bc7cf899e1b22727de42df0147a7e))
* **word:** remove invalid workfile links ([57f244b](https://github.com/karma-yrb/ateliers-Bureautique/commit/57f244bedb580eda1404ae9744cf423719f75a29))
* **word:** remove invalid workfile links ([42150a1](https://github.com/karma-yrb/ateliers-Bureautique/commit/42150a1c7e04180ea9710404f97723c8e5f83936))
* **word:** repair broken instructions for ex-039 ([2b17558](https://github.com/karma-yrb/ateliers-Bureautique/commit/2b175588d11fab2e95650ce7116ee19a01d78503))
* **word:** repair ex-039 encoding-safe font install step ([3c187ef](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c187ef613ce3e9dc44a5af2b8ae7f6a8470e5ac))
* **word:** repair misencoded completion icon ([3c3b0d3](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c3b0d3442fdba11927e2a96147444911f1e6f35))
* **word:** replace invalid workfile with download resource ([0fa1067](https://github.com/karma-yrb/ateliers-Bureautique/commit/0fa106764f548f0b91b3a99573d10977d07b110b))
* **word:** replace invalid workfile with download resource ([6db5aa4](https://github.com/karma-yrb/ateliers-Bureautique/commit/6db5aa42f3cbcb01c23395c79f7bc48a052d42f0))
* **word:** replace repeated intro with default Word start steps for ex-076 ([af58b71](https://github.com/karma-yrb/ateliers-Bureautique/commit/af58b7193643980dc441fa3e5bc5a47f7115f862))
* **word:** restore proper accents in ex-039 font instructions ([4b90a4b](https://github.com/karma-yrb/ateliers-Bureautique/commit/4b90a4bb1c9c0a96105a7804a8382683fd55c1e9))
* **word:** restore proper accents in ex-063 intro step ([f13bd79](https://github.com/karma-yrb/ateliers-Bureautique/commit/f13bd79c5f368f0236b2f1f232c52d675388b93d))
* **word:** restore proper accents in ex-076 setup steps ([b6a9bbf](https://github.com/karma-yrb/ateliers-Bureautique/commit/b6a9bbf1f5e11519f21c8cdcfedd3f1d4394ae6e))
* **word:** set explicit single download label for ex-043 ([4823acb](https://github.com/karma-yrb/ateliers-Bureautique/commit/4823acb1256b9a9bce84883e4a1a3c9d4d84ef9f))
* **workfile:** hide unusable open file button ([507a385](https://github.com/karma-yrb/ateliers-Bureautique/commit/507a3851b8d619e52429c401824ba82b0285bbbc))

## [1.17.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.7...v1.17.0) (2026-07-10)


### Features

* **availability:** add module and exercise activation overrides ([4efc581](https://github.com/karma-yrb/ateliers-Bureautique/commit/4efc58140c0faab68d850fe8eade10565b192165))
* **connected:** add deployment config, prefer server-backed user folders, and handle local/server progress conflicts ([52fd4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/52fd4f76c81dd68a45eee4534e86f07cbf0495c6))
* **connected:** add explicit local or server folder selection in user setup ([6fad7a2](https://github.com/karma-yrb/ateliers-Bureautique/commit/6fad7a2e1b2240c4bdca278984e9ce44bfd5e9d3))
* **connected:** clarify local and server folder actions in user setup ([12a32f3](https://github.com/karma-yrb/ateliers-Bureautique/commit/12a32f36b6ef6d487b38e7d6ab7791f52e9b61de))
* **connected:** guide local and server folder reuse in user setup ([11f82fe](https://github.com/karma-yrb/ateliers-Bureautique/commit/11f82fef1057f5aa0958b2cb7ed7b35aac726232))
* **core:** add exercise feedback and usability reports ([5db0fdb](https://github.com/karma-yrb/ateliers-Bureautique/commit/5db0fdb394d3f86b4c4be56ded3a40c6dd8d4d45))
* **header:** deplacer l'accueil bureautique dans le header ([50109fc](https://github.com/karma-yrb/ateliers-Bureautique/commit/50109fc5c1e87519350596edead3b0b31eedd139))
* **home:** refine landing page hero and enable PowerPoint ([c8261fb](https://github.com/karma-yrb/ateliers-Bureautique/commit/c8261fb968e333834906cc5978744948210a1d41))
* **modules:** ajouter le bouton accueil bureautique ([97fff79](https://github.com/karma-yrb/ateliers-Bureautique/commit/97fff799a2adb646f44c3f339130d9bcffd375a3))
* **powerpoint:** add powerpoint workshop ([ab2eebb](https://github.com/karma-yrb/ateliers-Bureautique/commit/ab2eebb2c6af3eb244d94b281712e243be6ecd5f))
* **theme:** personnalise l'identite visuelle des modules ([ac7c7b9](https://github.com/karma-yrb/ateliers-Bureautique/commit/ac7c7b931ce1e5856d48ea951eece20fe4b45a9d))


### Bug Fixes

* **deploy:** publish powerpoint page ([03f45c0](https://github.com/karma-yrb/ateliers-Bureautique/commit/03f45c09f46a823c104f519ea9df4f4baea95d43))
* **excel-ex-001:** add explicit captions for each result image ([3411f6e](https://github.com/karma-yrb/ateliers-Bureautique/commit/3411f6e29b035e84313dc719e608e1953eb58e36))
* **excel-ex-011:** harmonize steps into a single coherent list ([60bcc2f](https://github.com/karma-yrb/ateliers-Bureautique/commit/60bcc2f76859f8af8ac326a2a06355193a87cb6d))
* **excel-ex-016:** rewrite instructions to be clear and digestible ([1b82778](https://github.com/karma-yrb/ateliers-Bureautique/commit/1b82778c414b31062d3989599becc978340a53d7))
* **excel-ex-022:** add explicit decompression step and clearer workflow ([a1cac39](https://github.com/karma-yrb/ateliers-Bureautique/commit/a1cac3915940045e8816b16c5cc989f8761f4527))
* **excel-ex-026:** reorder workflow and end with icon insertion ([d185a1b](https://github.com/karma-yrb/ateliers-Bureautique/commit/d185a1b36e4a56734ec367bdd1cb7e91b4afcc90))
* **excel-ex-031:** rewrite unclear mixed text into actionable steps ([25b03d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/25b03d0c0dda624e16ebafc40837785c42625d43))
* **excel-ex-032:** clarify coccinelle and Louis Braille image insertion ([e6e5e4d](https://github.com/karma-yrb/ateliers-Bureautique/commit/e6e5e4d2ed103e0046f21286540acf7d02b60b6c))
* **excel-ex-033:** remove repeated decompression wording ([30023ed](https://github.com/karma-yrb/ateliers-Bureautique/commit/30023ed0845dffcec67b08606629d115654f0483))
* **excel-ex-037:** remove enonce image and normalize download link roles ([8a9880e](https://github.com/karma-yrb/ateliers-Bureautique/commit/8a9880e52d9b749cb82796f5f2247f4ab3715e69))
* **feedback:** align selected toggle colors ([8fe8295](https://github.com/karma-yrb/ateliers-Bureautique/commit/8fe8295b414b6bf58e1a1c5d38fc57845e8b898b))
* **header:** corriger le lien accueil bureautique ([e2aa251](https://github.com/karma-yrb/ateliers-Bureautique/commit/e2aa251be1b84b0b52e13eecef95bf44237923a9))
* **header:** corriger le retour vers l'accueil publie ([565a4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/565a4f74b9aab66da0ae191b3515e5333636bd74))
* **home:** disable powerpoint access ([c359c1f](https://github.com/karma-yrb/ateliers-Bureautique/commit/c359c1f86b4ba7a688fa169930b693c4a5858e15))
* **home:** hide powerpoint access ([aeb54f6](https://github.com/karma-yrb/ateliers-Bureautique/commit/aeb54f60d9599ad7643235f7cea843e4cae0703a))
* **homepage:** display global version badge ([8c35d9d](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c35d9deb38d8e6e737100df2260c6183d5d5e39))
* **home:** reactivate powerpoint access ([8c231a8](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c231a8df9d2690029e740b179d387b3c0ffa846))
* **home:** reduce disabled powerpoint opacity ([9f2255c](https://github.com/karma-yrb/ateliers-Bureautique/commit/9f2255ce946681515b2b7f804f656ca9b6e50cff))
* **modal:** unifie et simplifie la fin d'exercice ([334ba1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/334ba1e21d02ae259f897270a69ed5913c443201))
* **modules:** link version badge to releases ([4fab6ec](https://github.com/karma-yrb/ateliers-Bureautique/commit/4fab6ec72335fc7ef822b926fe3e33bc0d527f83))
* **modules:** link version badge to releases ([21fee96](https://github.com/karma-yrb/ateliers-Bureautique/commit/21fee96aee15ab353af4aed957768654408c226f))
* **modules:** persist release badge links ([d91b501](https://github.com/karma-yrb/ateliers-Bureautique/commit/d91b501802b2aad436cff05cbddb7c293ac2a592))
* **modules:** restaurer le bouton accueil bureautique ([6baae3c](https://github.com/karma-yrb/ateliers-Bureautique/commit/6baae3c0cdbc50310dbb4cb876d3c6abe997c9cd))
* **powerpoint:** align statement and result visuals in structured exercise data ([dfd3113](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd311327e2937e75e0731b8579dedb15ac66172))
* **release:** run root npm commands through cmd on windows ([3adb0f9](https://github.com/karma-yrb/ateliers-Bureautique/commit/3adb0f97055fe2656d741b4f5313f1cb01e694d1))
* **release:** support npm invocation on windows ([3fd0b20](https://github.com/karma-yrb/ateliers-Bureautique/commit/3fd0b20a544be9f0dc2cce6c58da1e950ea20b7d))
* **repo:** nettoie le backup et fiabilise le test html ([f3c1040](https://github.com/karma-yrb/ateliers-Bureautique/commit/f3c1040033d304bc63b5b9590a384efc8c727764))
* **ui:** corrige l icone du selecteur de dossier ([318113a](https://github.com/karma-yrb/ateliers-Bureautique/commit/318113a7cc5a1f1ec4f305ff471f33572290f8c8))
* **ui:** corrige les icones du menu utilisateur ([2051715](https://github.com/karma-yrb/ateliers-Bureautique/commit/2051715c9d252ce88a39f45fd213b0345b70ad75))
* **user-setup:** clarify account picker label ([e45fb8e](https://github.com/karma-yrb/ateliers-Bureautique/commit/e45fb8e7aaf948ba54d91ee8d6baceb67fdbcb8f))
* **ux:** affichage nom, étape lancement et reset section Préparer l'exercice ([cb59d55](https://github.com/karma-yrb/ateliers-Bureautique/commit/cb59d551856a72978c85759630695b28e9afc17d))
* **word-ex-032:** add missing source zip ([dfd15e0](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd15e09c68d52a5e74ac746d17a2390d647cc29))
* **word-ex-033:** clarifie description et etapes ([25a0c9c](https://github.com/karma-yrb/ateliers-Bureautique/commit/25a0c9c149006a31657706ea2effaca8f242ec44))
* **word-ex-073:** add missing logo download ([5dabe5b](https://github.com/karma-yrb/ateliers-Bureautique/commit/5dabe5b2bf78aa1120782d7c482b8401370586ba))
* **word-mise-en-colonne:** corrige le rendu et enrichit les consignes ([6dedbf9](https://github.com/karma-yrb/ateliers-Bureautique/commit/6dedbf97b578e2ead0b9a00372c26cf035045df4))
* **word:** add missing image download ([9d019c7](https://github.com/karma-yrb/ateliers-Bureautique/commit/9d019c78392b41dc4c0c4370ab5c1bed1d111fc3))
* **word:** add missing image download ([dacf1cd](https://github.com/karma-yrb/ateliers-Bureautique/commit/dacf1cdf3b6baf6bfaf97af4f3115920c8e8dc75))
* **word:** add missing image download ([9535151](https://github.com/karma-yrb/ateliers-Bureautique/commit/9535151b4abf43afa3d4c34b51cfab3942558db4))
* **word:** add missing image download ([84472c9](https://github.com/karma-yrb/ateliers-Bureautique/commit/84472c92e010b32a7fef5cbe73856fdfdb327440))
* **word:** add missing image download ([8d1b1d4](https://github.com/karma-yrb/ateliers-Bureautique/commit/8d1b1d4d2052433574a2982bbe0d4598add28393))
* **word:** add missing image download for ex-081 ([2371bb2](https://github.com/karma-yrb/ateliers-Bureautique/commit/2371bb2f3a252fe6c457da714915cc28747c0f96))
* **word:** add missing secondary resource ([fb3f145](https://github.com/karma-yrb/ateliers-Bureautique/commit/fb3f1455fd18b5e13c93e134029ab1323bbea8f9))
* **word:** add missing secondary resource ([907b33f](https://github.com/karma-yrb/ateliers-Bureautique/commit/907b33f87bf1b66efec42f4d4462b0f83d1cb7d5))
* **word:** add missing secondary resource ([249b667](https://github.com/karma-yrb/ateliers-Bureautique/commit/249b667d194b895cc8645ec14c4c3e90655fbe8d))
* **word:** add missing secondary resource ([1fed0c3](https://github.com/karma-yrb/ateliers-Bureautique/commit/1fed0c3faece2969961b3a385a494a0a01e55608))
* **word:** add missing secondary resource ([5fef045](https://github.com/karma-yrb/ateliers-Bureautique/commit/5fef0451074d970169a8219a9855dac3e3c7e91f))
* **word:** add missing secondary resource ([212c72c](https://github.com/karma-yrb/ateliers-Bureautique/commit/212c72c4cf74b9d149eb3f709d18bf24d4693404))
* **word:** add missing secondary resource ([5e32189](https://github.com/karma-yrb/ateliers-Bureautique/commit/5e3218978b58a63f540e0fe50dd7d5348615c9f8))
* **word:** add missing secondary resource ([da87c1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/da87c1e7dee51e69dd2f92e072108ade1f932d0f))
* **word:** ajuste les descriptions et etapes d'exercices ([9d2fa0b](https://github.com/karma-yrb/ateliers-Bureautique/commit/9d2fa0b9e238675f566e2860222188e9244a8430))
* **word:** keep only zip resource for ex-043 ([039bbb1](https://github.com/karma-yrb/ateliers-Bureautique/commit/039bbb197a4a485b62adaa6efe6428d852f1c81d))
* **word:** refine font setup instructions for ex-039 ([a54bbc4](https://github.com/karma-yrb/ateliers-Bureautique/commit/a54bbc4095c8eef4924cbb0b7613560883fbf7b4))
* **word:** remove invalid workfile for ex-047 ([243ca95](https://github.com/karma-yrb/ateliers-Bureautique/commit/243ca95a2767ee6b8d918501fd0d559cfe16a35d))
* **word:** remove invalid workfile for ex-076 ([10c9c04](https://github.com/karma-yrb/ateliers-Bureautique/commit/10c9c046613554675fcb37cc2716497bf6a60c74))
* **word:** remove invalid workfile link ([ef8e8ea](https://github.com/karma-yrb/ateliers-Bureautique/commit/ef8e8eabf5486d0822309cda60e5b60bc7bcdab1))
* **word:** remove invalid workfile link ([5b08394](https://github.com/karma-yrb/ateliers-Bureautique/commit/5b083940d23a311d8917e528d182e9dcf603598e))
* **word:** remove invalid workfile link ([7185ee8](https://github.com/karma-yrb/ateliers-Bureautique/commit/7185ee874d8d5edfbfc49559d9b1daceca6d6cc8))
* **word:** remove invalid workfile links ([ba2c48e](https://github.com/karma-yrb/ateliers-Bureautique/commit/ba2c48e89989ab3d5931bfdfa329853e06f5d58c))
* **word:** remove invalid workfile links ([bd263d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/bd263d0e588bc7cf899e1b22727de42df0147a7e))
* **word:** remove invalid workfile links ([57f244b](https://github.com/karma-yrb/ateliers-Bureautique/commit/57f244bedb580eda1404ae9744cf423719f75a29))
* **word:** remove invalid workfile links ([42150a1](https://github.com/karma-yrb/ateliers-Bureautique/commit/42150a1c7e04180ea9710404f97723c8e5f83936))
* **word:** repair broken instructions for ex-039 ([2b17558](https://github.com/karma-yrb/ateliers-Bureautique/commit/2b175588d11fab2e95650ce7116ee19a01d78503))
* **word:** repair ex-039 encoding-safe font install step ([3c187ef](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c187ef613ce3e9dc44a5af2b8ae7f6a8470e5ac))
* **word:** repair misencoded completion icon ([3c3b0d3](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c3b0d3442fdba11927e2a96147444911f1e6f35))
* **word:** replace invalid workfile with download resource ([0fa1067](https://github.com/karma-yrb/ateliers-Bureautique/commit/0fa106764f548f0b91b3a99573d10977d07b110b))
* **word:** replace invalid workfile with download resource ([6db5aa4](https://github.com/karma-yrb/ateliers-Bureautique/commit/6db5aa42f3cbcb01c23395c79f7bc48a052d42f0))
* **word:** replace repeated intro with default Word start steps for ex-076 ([af58b71](https://github.com/karma-yrb/ateliers-Bureautique/commit/af58b7193643980dc441fa3e5bc5a47f7115f862))
* **word:** set explicit single download label for ex-043 ([4823acb](https://github.com/karma-yrb/ateliers-Bureautique/commit/4823acb1256b9a9bce84883e4a1a3c9d4d84ef9f))
* **workfile:** hide unusable open file button ([507a385](https://github.com/karma-yrb/ateliers-Bureautique/commit/507a3851b8d619e52429c401824ba82b0285bbbc))

## [1.16.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.7...v1.16.0) (2026-07-10)


### Features

* **availability:** add module and exercise activation overrides ([4efc581](https://github.com/karma-yrb/ateliers-Bureautique/commit/4efc58140c0faab68d850fe8eade10565b192165))
* **connected:** add deployment config, prefer server-backed user folders, and handle local/server progress conflicts ([52fd4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/52fd4f76c81dd68a45eee4534e86f07cbf0495c6))
* **connected:** add explicit local or server folder selection in user setup ([6fad7a2](https://github.com/karma-yrb/ateliers-Bureautique/commit/6fad7a2e1b2240c4bdca278984e9ce44bfd5e9d3))
* **connected:** clarify local and server folder actions in user setup ([12a32f3](https://github.com/karma-yrb/ateliers-Bureautique/commit/12a32f36b6ef6d487b38e7d6ab7791f52e9b61de))
* **connected:** guide local and server folder reuse in user setup ([11f82fe](https://github.com/karma-yrb/ateliers-Bureautique/commit/11f82fef1057f5aa0958b2cb7ed7b35aac726232))
* **core:** add exercise feedback and usability reports ([5db0fdb](https://github.com/karma-yrb/ateliers-Bureautique/commit/5db0fdb394d3f86b4c4be56ded3a40c6dd8d4d45))
* **header:** deplacer l'accueil bureautique dans le header ([50109fc](https://github.com/karma-yrb/ateliers-Bureautique/commit/50109fc5c1e87519350596edead3b0b31eedd139))
* **home:** refine landing page hero and enable PowerPoint ([c8261fb](https://github.com/karma-yrb/ateliers-Bureautique/commit/c8261fb968e333834906cc5978744948210a1d41))
* **modules:** ajouter le bouton accueil bureautique ([97fff79](https://github.com/karma-yrb/ateliers-Bureautique/commit/97fff799a2adb646f44c3f339130d9bcffd375a3))
* **powerpoint:** add powerpoint workshop ([ab2eebb](https://github.com/karma-yrb/ateliers-Bureautique/commit/ab2eebb2c6af3eb244d94b281712e243be6ecd5f))
* **theme:** personnalise l'identite visuelle des modules ([ac7c7b9](https://github.com/karma-yrb/ateliers-Bureautique/commit/ac7c7b931ce1e5856d48ea951eece20fe4b45a9d))


### Bug Fixes

* **deploy:** publish powerpoint page ([03f45c0](https://github.com/karma-yrb/ateliers-Bureautique/commit/03f45c09f46a823c104f519ea9df4f4baea95d43))
* **excel-ex-001:** add explicit captions for each result image ([3411f6e](https://github.com/karma-yrb/ateliers-Bureautique/commit/3411f6e29b035e84313dc719e608e1953eb58e36))
* **excel-ex-011:** harmonize steps into a single coherent list ([60bcc2f](https://github.com/karma-yrb/ateliers-Bureautique/commit/60bcc2f76859f8af8ac326a2a06355193a87cb6d))
* **excel-ex-016:** rewrite instructions to be clear and digestible ([1b82778](https://github.com/karma-yrb/ateliers-Bureautique/commit/1b82778c414b31062d3989599becc978340a53d7))
* **excel-ex-022:** add explicit decompression step and clearer workflow ([a1cac39](https://github.com/karma-yrb/ateliers-Bureautique/commit/a1cac3915940045e8816b16c5cc989f8761f4527))
* **excel-ex-026:** reorder workflow and end with icon insertion ([d185a1b](https://github.com/karma-yrb/ateliers-Bureautique/commit/d185a1b36e4a56734ec367bdd1cb7e91b4afcc90))
* **excel-ex-031:** rewrite unclear mixed text into actionable steps ([25b03d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/25b03d0c0dda624e16ebafc40837785c42625d43))
* **excel-ex-032:** clarify coccinelle and Louis Braille image insertion ([e6e5e4d](https://github.com/karma-yrb/ateliers-Bureautique/commit/e6e5e4d2ed103e0046f21286540acf7d02b60b6c))
* **excel-ex-033:** remove repeated decompression wording ([30023ed](https://github.com/karma-yrb/ateliers-Bureautique/commit/30023ed0845dffcec67b08606629d115654f0483))
* **excel-ex-037:** remove enonce image and normalize download link roles ([8a9880e](https://github.com/karma-yrb/ateliers-Bureautique/commit/8a9880e52d9b749cb82796f5f2247f4ab3715e69))
* **feedback:** align selected toggle colors ([8fe8295](https://github.com/karma-yrb/ateliers-Bureautique/commit/8fe8295b414b6bf58e1a1c5d38fc57845e8b898b))
* **header:** corriger le lien accueil bureautique ([e2aa251](https://github.com/karma-yrb/ateliers-Bureautique/commit/e2aa251be1b84b0b52e13eecef95bf44237923a9))
* **header:** corriger le retour vers l'accueil publie ([565a4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/565a4f74b9aab66da0ae191b3515e5333636bd74))
* **home:** disable powerpoint access ([c359c1f](https://github.com/karma-yrb/ateliers-Bureautique/commit/c359c1f86b4ba7a688fa169930b693c4a5858e15))
* **home:** hide powerpoint access ([aeb54f6](https://github.com/karma-yrb/ateliers-Bureautique/commit/aeb54f60d9599ad7643235f7cea843e4cae0703a))
* **homepage:** display global version badge ([8c35d9d](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c35d9deb38d8e6e737100df2260c6183d5d5e39))
* **home:** reactivate powerpoint access ([8c231a8](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c231a8df9d2690029e740b179d387b3c0ffa846))
* **home:** reduce disabled powerpoint opacity ([9f2255c](https://github.com/karma-yrb/ateliers-Bureautique/commit/9f2255ce946681515b2b7f804f656ca9b6e50cff))
* **modal:** unifie et simplifie la fin d'exercice ([334ba1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/334ba1e21d02ae259f897270a69ed5913c443201))
* **modules:** link version badge to releases ([4fab6ec](https://github.com/karma-yrb/ateliers-Bureautique/commit/4fab6ec72335fc7ef822b926fe3e33bc0d527f83))
* **modules:** link version badge to releases ([21fee96](https://github.com/karma-yrb/ateliers-Bureautique/commit/21fee96aee15ab353af4aed957768654408c226f))
* **modules:** persist release badge links ([d91b501](https://github.com/karma-yrb/ateliers-Bureautique/commit/d91b501802b2aad436cff05cbddb7c293ac2a592))
* **modules:** restaurer le bouton accueil bureautique ([6baae3c](https://github.com/karma-yrb/ateliers-Bureautique/commit/6baae3c0cdbc50310dbb4cb876d3c6abe997c9cd))
* **powerpoint:** align statement and result visuals in structured exercise data ([dfd3113](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd311327e2937e75e0731b8579dedb15ac66172))
* **release:** run root npm commands through cmd on windows ([3adb0f9](https://github.com/karma-yrb/ateliers-Bureautique/commit/3adb0f97055fe2656d741b4f5313f1cb01e694d1))
* **release:** support npm invocation on windows ([3fd0b20](https://github.com/karma-yrb/ateliers-Bureautique/commit/3fd0b20a544be9f0dc2cce6c58da1e950ea20b7d))
* **repo:** nettoie le backup et fiabilise le test html ([f3c1040](https://github.com/karma-yrb/ateliers-Bureautique/commit/f3c1040033d304bc63b5b9590a384efc8c727764))
* **ui:** corrige l icone du selecteur de dossier ([318113a](https://github.com/karma-yrb/ateliers-Bureautique/commit/318113a7cc5a1f1ec4f305ff471f33572290f8c8))
* **ui:** corrige les icones du menu utilisateur ([2051715](https://github.com/karma-yrb/ateliers-Bureautique/commit/2051715c9d252ce88a39f45fd213b0345b70ad75))
* **user-setup:** clarify account picker label ([e45fb8e](https://github.com/karma-yrb/ateliers-Bureautique/commit/e45fb8e7aaf948ba54d91ee8d6baceb67fdbcb8f))
* **ux:** affichage nom, étape lancement et reset section Préparer l'exercice ([cb59d55](https://github.com/karma-yrb/ateliers-Bureautique/commit/cb59d551856a72978c85759630695b28e9afc17d))
* **word-ex-032:** add missing source zip ([dfd15e0](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd15e09c68d52a5e74ac746d17a2390d647cc29))
* **word-ex-033:** clarifie description et etapes ([25a0c9c](https://github.com/karma-yrb/ateliers-Bureautique/commit/25a0c9c149006a31657706ea2effaca8f242ec44))
* **word-ex-073:** add missing logo download ([5dabe5b](https://github.com/karma-yrb/ateliers-Bureautique/commit/5dabe5b2bf78aa1120782d7c482b8401370586ba))
* **word-mise-en-colonne:** corrige le rendu et enrichit les consignes ([6dedbf9](https://github.com/karma-yrb/ateliers-Bureautique/commit/6dedbf97b578e2ead0b9a00372c26cf035045df4))
* **word:** add missing image download ([9d019c7](https://github.com/karma-yrb/ateliers-Bureautique/commit/9d019c78392b41dc4c0c4370ab5c1bed1d111fc3))
* **word:** add missing image download ([dacf1cd](https://github.com/karma-yrb/ateliers-Bureautique/commit/dacf1cdf3b6baf6bfaf97af4f3115920c8e8dc75))
* **word:** add missing image download ([9535151](https://github.com/karma-yrb/ateliers-Bureautique/commit/9535151b4abf43afa3d4c34b51cfab3942558db4))
* **word:** add missing image download ([84472c9](https://github.com/karma-yrb/ateliers-Bureautique/commit/84472c92e010b32a7fef5cbe73856fdfdb327440))
* **word:** add missing image download ([8d1b1d4](https://github.com/karma-yrb/ateliers-Bureautique/commit/8d1b1d4d2052433574a2982bbe0d4598add28393))
* **word:** add missing image download for ex-081 ([2371bb2](https://github.com/karma-yrb/ateliers-Bureautique/commit/2371bb2f3a252fe6c457da714915cc28747c0f96))
* **word:** add missing secondary resource ([fb3f145](https://github.com/karma-yrb/ateliers-Bureautique/commit/fb3f1455fd18b5e13c93e134029ab1323bbea8f9))
* **word:** add missing secondary resource ([907b33f](https://github.com/karma-yrb/ateliers-Bureautique/commit/907b33f87bf1b66efec42f4d4462b0f83d1cb7d5))
* **word:** add missing secondary resource ([249b667](https://github.com/karma-yrb/ateliers-Bureautique/commit/249b667d194b895cc8645ec14c4c3e90655fbe8d))
* **word:** add missing secondary resource ([1fed0c3](https://github.com/karma-yrb/ateliers-Bureautique/commit/1fed0c3faece2969961b3a385a494a0a01e55608))
* **word:** add missing secondary resource ([5fef045](https://github.com/karma-yrb/ateliers-Bureautique/commit/5fef0451074d970169a8219a9855dac3e3c7e91f))
* **word:** add missing secondary resource ([212c72c](https://github.com/karma-yrb/ateliers-Bureautique/commit/212c72c4cf74b9d149eb3f709d18bf24d4693404))
* **word:** add missing secondary resource ([5e32189](https://github.com/karma-yrb/ateliers-Bureautique/commit/5e3218978b58a63f540e0fe50dd7d5348615c9f8))
* **word:** add missing secondary resource ([da87c1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/da87c1e7dee51e69dd2f92e072108ade1f932d0f))
* **word:** ajuste les descriptions et etapes d'exercices ([9d2fa0b](https://github.com/karma-yrb/ateliers-Bureautique/commit/9d2fa0b9e238675f566e2860222188e9244a8430))
* **word:** keep only zip resource for ex-043 ([039bbb1](https://github.com/karma-yrb/ateliers-Bureautique/commit/039bbb197a4a485b62adaa6efe6428d852f1c81d))
* **word:** remove invalid workfile for ex-047 ([243ca95](https://github.com/karma-yrb/ateliers-Bureautique/commit/243ca95a2767ee6b8d918501fd0d559cfe16a35d))
* **word:** remove invalid workfile for ex-076 ([10c9c04](https://github.com/karma-yrb/ateliers-Bureautique/commit/10c9c046613554675fcb37cc2716497bf6a60c74))
* **word:** remove invalid workfile link ([ef8e8ea](https://github.com/karma-yrb/ateliers-Bureautique/commit/ef8e8eabf5486d0822309cda60e5b60bc7bcdab1))
* **word:** remove invalid workfile link ([5b08394](https://github.com/karma-yrb/ateliers-Bureautique/commit/5b083940d23a311d8917e528d182e9dcf603598e))
* **word:** remove invalid workfile link ([7185ee8](https://github.com/karma-yrb/ateliers-Bureautique/commit/7185ee874d8d5edfbfc49559d9b1daceca6d6cc8))
* **word:** remove invalid workfile links ([ba2c48e](https://github.com/karma-yrb/ateliers-Bureautique/commit/ba2c48e89989ab3d5931bfdfa329853e06f5d58c))
* **word:** remove invalid workfile links ([bd263d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/bd263d0e588bc7cf899e1b22727de42df0147a7e))
* **word:** remove invalid workfile links ([57f244b](https://github.com/karma-yrb/ateliers-Bureautique/commit/57f244bedb580eda1404ae9744cf423719f75a29))
* **word:** remove invalid workfile links ([42150a1](https://github.com/karma-yrb/ateliers-Bureautique/commit/42150a1c7e04180ea9710404f97723c8e5f83936))
* **word:** repair broken instructions for ex-039 ([2b17558](https://github.com/karma-yrb/ateliers-Bureautique/commit/2b175588d11fab2e95650ce7116ee19a01d78503))
* **word:** repair misencoded completion icon ([3c3b0d3](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c3b0d3442fdba11927e2a96147444911f1e6f35))
* **word:** replace invalid workfile with download resource ([0fa1067](https://github.com/karma-yrb/ateliers-Bureautique/commit/0fa106764f548f0b91b3a99573d10977d07b110b))
* **word:** replace invalid workfile with download resource ([6db5aa4](https://github.com/karma-yrb/ateliers-Bureautique/commit/6db5aa42f3cbcb01c23395c79f7bc48a052d42f0))
* **workfile:** hide unusable open file button ([507a385](https://github.com/karma-yrb/ateliers-Bureautique/commit/507a3851b8d619e52429c401824ba82b0285bbbc))

## [1.15.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.7...v1.15.0) (2026-07-10)


### Features

* **availability:** add module and exercise activation overrides ([4efc581](https://github.com/karma-yrb/ateliers-Bureautique/commit/4efc58140c0faab68d850fe8eade10565b192165))
* **connected:** add deployment config, prefer server-backed user folders, and handle local/server progress conflicts ([52fd4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/52fd4f76c81dd68a45eee4534e86f07cbf0495c6))
* **connected:** add explicit local or server folder selection in user setup ([6fad7a2](https://github.com/karma-yrb/ateliers-Bureautique/commit/6fad7a2e1b2240c4bdca278984e9ce44bfd5e9d3))
* **connected:** clarify local and server folder actions in user setup ([12a32f3](https://github.com/karma-yrb/ateliers-Bureautique/commit/12a32f36b6ef6d487b38e7d6ab7791f52e9b61de))
* **connected:** guide local and server folder reuse in user setup ([11f82fe](https://github.com/karma-yrb/ateliers-Bureautique/commit/11f82fef1057f5aa0958b2cb7ed7b35aac726232))
* **core:** add exercise feedback and usability reports ([5db0fdb](https://github.com/karma-yrb/ateliers-Bureautique/commit/5db0fdb394d3f86b4c4be56ded3a40c6dd8d4d45))
* **header:** deplacer l'accueil bureautique dans le header ([50109fc](https://github.com/karma-yrb/ateliers-Bureautique/commit/50109fc5c1e87519350596edead3b0b31eedd139))
* **home:** refine landing page hero and enable PowerPoint ([c8261fb](https://github.com/karma-yrb/ateliers-Bureautique/commit/c8261fb968e333834906cc5978744948210a1d41))
* **modules:** ajouter le bouton accueil bureautique ([97fff79](https://github.com/karma-yrb/ateliers-Bureautique/commit/97fff799a2adb646f44c3f339130d9bcffd375a3))
* **powerpoint:** add powerpoint workshop ([ab2eebb](https://github.com/karma-yrb/ateliers-Bureautique/commit/ab2eebb2c6af3eb244d94b281712e243be6ecd5f))
* **theme:** personnalise l'identite visuelle des modules ([ac7c7b9](https://github.com/karma-yrb/ateliers-Bureautique/commit/ac7c7b931ce1e5856d48ea951eece20fe4b45a9d))


### Bug Fixes

* **deploy:** publish powerpoint page ([03f45c0](https://github.com/karma-yrb/ateliers-Bureautique/commit/03f45c09f46a823c104f519ea9df4f4baea95d43))
* **excel-ex-001:** add explicit captions for each result image ([3411f6e](https://github.com/karma-yrb/ateliers-Bureautique/commit/3411f6e29b035e84313dc719e608e1953eb58e36))
* **excel-ex-011:** harmonize steps into a single coherent list ([60bcc2f](https://github.com/karma-yrb/ateliers-Bureautique/commit/60bcc2f76859f8af8ac326a2a06355193a87cb6d))
* **excel-ex-016:** rewrite instructions to be clear and digestible ([1b82778](https://github.com/karma-yrb/ateliers-Bureautique/commit/1b82778c414b31062d3989599becc978340a53d7))
* **excel-ex-022:** add explicit decompression step and clearer workflow ([a1cac39](https://github.com/karma-yrb/ateliers-Bureautique/commit/a1cac3915940045e8816b16c5cc989f8761f4527))
* **excel-ex-026:** reorder workflow and end with icon insertion ([d185a1b](https://github.com/karma-yrb/ateliers-Bureautique/commit/d185a1b36e4a56734ec367bdd1cb7e91b4afcc90))
* **excel-ex-031:** rewrite unclear mixed text into actionable steps ([25b03d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/25b03d0c0dda624e16ebafc40837785c42625d43))
* **excel-ex-032:** clarify coccinelle and Louis Braille image insertion ([e6e5e4d](https://github.com/karma-yrb/ateliers-Bureautique/commit/e6e5e4d2ed103e0046f21286540acf7d02b60b6c))
* **excel-ex-033:** remove repeated decompression wording ([30023ed](https://github.com/karma-yrb/ateliers-Bureautique/commit/30023ed0845dffcec67b08606629d115654f0483))
* **excel-ex-037:** remove enonce image and normalize download link roles ([8a9880e](https://github.com/karma-yrb/ateliers-Bureautique/commit/8a9880e52d9b749cb82796f5f2247f4ab3715e69))
* **feedback:** align selected toggle colors ([8fe8295](https://github.com/karma-yrb/ateliers-Bureautique/commit/8fe8295b414b6bf58e1a1c5d38fc57845e8b898b))
* **header:** corriger le lien accueil bureautique ([e2aa251](https://github.com/karma-yrb/ateliers-Bureautique/commit/e2aa251be1b84b0b52e13eecef95bf44237923a9))
* **header:** corriger le retour vers l'accueil publie ([565a4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/565a4f74b9aab66da0ae191b3515e5333636bd74))
* **home:** disable powerpoint access ([c359c1f](https://github.com/karma-yrb/ateliers-Bureautique/commit/c359c1f86b4ba7a688fa169930b693c4a5858e15))
* **home:** hide powerpoint access ([aeb54f6](https://github.com/karma-yrb/ateliers-Bureautique/commit/aeb54f60d9599ad7643235f7cea843e4cae0703a))
* **homepage:** display global version badge ([8c35d9d](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c35d9deb38d8e6e737100df2260c6183d5d5e39))
* **home:** reactivate powerpoint access ([8c231a8](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c231a8df9d2690029e740b179d387b3c0ffa846))
* **home:** reduce disabled powerpoint opacity ([9f2255c](https://github.com/karma-yrb/ateliers-Bureautique/commit/9f2255ce946681515b2b7f804f656ca9b6e50cff))
* **modal:** unifie et simplifie la fin d'exercice ([334ba1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/334ba1e21d02ae259f897270a69ed5913c443201))
* **modules:** link version badge to releases ([4fab6ec](https://github.com/karma-yrb/ateliers-Bureautique/commit/4fab6ec72335fc7ef822b926fe3e33bc0d527f83))
* **modules:** link version badge to releases ([21fee96](https://github.com/karma-yrb/ateliers-Bureautique/commit/21fee96aee15ab353af4aed957768654408c226f))
* **modules:** persist release badge links ([d91b501](https://github.com/karma-yrb/ateliers-Bureautique/commit/d91b501802b2aad436cff05cbddb7c293ac2a592))
* **modules:** restaurer le bouton accueil bureautique ([6baae3c](https://github.com/karma-yrb/ateliers-Bureautique/commit/6baae3c0cdbc50310dbb4cb876d3c6abe997c9cd))
* **powerpoint:** align statement and result visuals in structured exercise data ([dfd3113](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd311327e2937e75e0731b8579dedb15ac66172))
* **release:** run root npm commands through cmd on windows ([3adb0f9](https://github.com/karma-yrb/ateliers-Bureautique/commit/3adb0f97055fe2656d741b4f5313f1cb01e694d1))
* **release:** support npm invocation on windows ([3fd0b20](https://github.com/karma-yrb/ateliers-Bureautique/commit/3fd0b20a544be9f0dc2cce6c58da1e950ea20b7d))
* **repo:** nettoie le backup et fiabilise le test html ([f3c1040](https://github.com/karma-yrb/ateliers-Bureautique/commit/f3c1040033d304bc63b5b9590a384efc8c727764))
* **ui:** corrige l icone du selecteur de dossier ([318113a](https://github.com/karma-yrb/ateliers-Bureautique/commit/318113a7cc5a1f1ec4f305ff471f33572290f8c8))
* **ui:** corrige les icones du menu utilisateur ([2051715](https://github.com/karma-yrb/ateliers-Bureautique/commit/2051715c9d252ce88a39f45fd213b0345b70ad75))
* **user-setup:** clarify account picker label ([e45fb8e](https://github.com/karma-yrb/ateliers-Bureautique/commit/e45fb8e7aaf948ba54d91ee8d6baceb67fdbcb8f))
* **ux:** affichage nom, étape lancement et reset section Préparer l'exercice ([cb59d55](https://github.com/karma-yrb/ateliers-Bureautique/commit/cb59d551856a72978c85759630695b28e9afc17d))
* **word-ex-032:** add missing source zip ([dfd15e0](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd15e09c68d52a5e74ac746d17a2390d647cc29))
* **word-ex-033:** clarifie description et etapes ([25a0c9c](https://github.com/karma-yrb/ateliers-Bureautique/commit/25a0c9c149006a31657706ea2effaca8f242ec44))
* **word-mise-en-colonne:** corrige le rendu et enrichit les consignes ([6dedbf9](https://github.com/karma-yrb/ateliers-Bureautique/commit/6dedbf97b578e2ead0b9a00372c26cf035045df4))
* **word:** ajuste les descriptions et etapes d'exercices ([9d2fa0b](https://github.com/karma-yrb/ateliers-Bureautique/commit/9d2fa0b9e238675f566e2860222188e9244a8430))
* **word:** repair misencoded completion icon ([3c3b0d3](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c3b0d3442fdba11927e2a96147444911f1e6f35))
* **workfile:** hide unusable open file button ([507a385](https://github.com/karma-yrb/ateliers-Bureautique/commit/507a3851b8d619e52429c401824ba82b0285bbbc))

## [1.14.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.7...v1.14.0) (2026-07-10)


### Features

* **availability:** add module and exercise activation overrides ([4efc581](https://github.com/karma-yrb/ateliers-Bureautique/commit/4efc58140c0faab68d850fe8eade10565b192165))
* **connected:** add deployment config, prefer server-backed user folders, and handle local/server progress conflicts ([52fd4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/52fd4f76c81dd68a45eee4534e86f07cbf0495c6))
* **connected:** add explicit local or server folder selection in user setup ([6fad7a2](https://github.com/karma-yrb/ateliers-Bureautique/commit/6fad7a2e1b2240c4bdca278984e9ce44bfd5e9d3))
* **connected:** clarify local and server folder actions in user setup ([12a32f3](https://github.com/karma-yrb/ateliers-Bureautique/commit/12a32f36b6ef6d487b38e7d6ab7791f52e9b61de))
* **connected:** guide local and server folder reuse in user setup ([11f82fe](https://github.com/karma-yrb/ateliers-Bureautique/commit/11f82fef1057f5aa0958b2cb7ed7b35aac726232))
* **core:** add exercise feedback and usability reports ([5db0fdb](https://github.com/karma-yrb/ateliers-Bureautique/commit/5db0fdb394d3f86b4c4be56ded3a40c6dd8d4d45))
* **header:** deplacer l'accueil bureautique dans le header ([50109fc](https://github.com/karma-yrb/ateliers-Bureautique/commit/50109fc5c1e87519350596edead3b0b31eedd139))
* **home:** refine landing page hero and enable PowerPoint ([c8261fb](https://github.com/karma-yrb/ateliers-Bureautique/commit/c8261fb968e333834906cc5978744948210a1d41))
* **modules:** ajouter le bouton accueil bureautique ([97fff79](https://github.com/karma-yrb/ateliers-Bureautique/commit/97fff799a2adb646f44c3f339130d9bcffd375a3))
* **powerpoint:** add powerpoint workshop ([ab2eebb](https://github.com/karma-yrb/ateliers-Bureautique/commit/ab2eebb2c6af3eb244d94b281712e243be6ecd5f))
* **theme:** personnalise l'identite visuelle des modules ([ac7c7b9](https://github.com/karma-yrb/ateliers-Bureautique/commit/ac7c7b931ce1e5856d48ea951eece20fe4b45a9d))


### Bug Fixes

* **deploy:** publish powerpoint page ([03f45c0](https://github.com/karma-yrb/ateliers-Bureautique/commit/03f45c09f46a823c104f519ea9df4f4baea95d43))
* **excel-ex-001:** add explicit captions for each result image ([3411f6e](https://github.com/karma-yrb/ateliers-Bureautique/commit/3411f6e29b035e84313dc719e608e1953eb58e36))
* **excel-ex-011:** harmonize steps into a single coherent list ([60bcc2f](https://github.com/karma-yrb/ateliers-Bureautique/commit/60bcc2f76859f8af8ac326a2a06355193a87cb6d))
* **excel-ex-016:** rewrite instructions to be clear and digestible ([1b82778](https://github.com/karma-yrb/ateliers-Bureautique/commit/1b82778c414b31062d3989599becc978340a53d7))
* **excel-ex-022:** add explicit decompression step and clearer workflow ([a1cac39](https://github.com/karma-yrb/ateliers-Bureautique/commit/a1cac3915940045e8816b16c5cc989f8761f4527))
* **excel-ex-026:** reorder workflow and end with icon insertion ([d185a1b](https://github.com/karma-yrb/ateliers-Bureautique/commit/d185a1b36e4a56734ec367bdd1cb7e91b4afcc90))
* **excel-ex-031:** rewrite unclear mixed text into actionable steps ([25b03d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/25b03d0c0dda624e16ebafc40837785c42625d43))
* **excel-ex-032:** clarify coccinelle and Louis Braille image insertion ([e6e5e4d](https://github.com/karma-yrb/ateliers-Bureautique/commit/e6e5e4d2ed103e0046f21286540acf7d02b60b6c))
* **excel-ex-033:** remove repeated decompression wording ([30023ed](https://github.com/karma-yrb/ateliers-Bureautique/commit/30023ed0845dffcec67b08606629d115654f0483))
* **excel-ex-037:** remove enonce image and normalize download link roles ([8a9880e](https://github.com/karma-yrb/ateliers-Bureautique/commit/8a9880e52d9b749cb82796f5f2247f4ab3715e69))
* **feedback:** align selected toggle colors ([8fe8295](https://github.com/karma-yrb/ateliers-Bureautique/commit/8fe8295b414b6bf58e1a1c5d38fc57845e8b898b))
* **header:** corriger le lien accueil bureautique ([e2aa251](https://github.com/karma-yrb/ateliers-Bureautique/commit/e2aa251be1b84b0b52e13eecef95bf44237923a9))
* **header:** corriger le retour vers l'accueil publie ([565a4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/565a4f74b9aab66da0ae191b3515e5333636bd74))
* **home:** disable powerpoint access ([c359c1f](https://github.com/karma-yrb/ateliers-Bureautique/commit/c359c1f86b4ba7a688fa169930b693c4a5858e15))
* **home:** hide powerpoint access ([aeb54f6](https://github.com/karma-yrb/ateliers-Bureautique/commit/aeb54f60d9599ad7643235f7cea843e4cae0703a))
* **homepage:** display global version badge ([8c35d9d](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c35d9deb38d8e6e737100df2260c6183d5d5e39))
* **home:** reactivate powerpoint access ([8c231a8](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c231a8df9d2690029e740b179d387b3c0ffa846))
* **home:** reduce disabled powerpoint opacity ([9f2255c](https://github.com/karma-yrb/ateliers-Bureautique/commit/9f2255ce946681515b2b7f804f656ca9b6e50cff))
* **modal:** unifie et simplifie la fin d'exercice ([334ba1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/334ba1e21d02ae259f897270a69ed5913c443201))
* **modules:** link version badge to releases ([4fab6ec](https://github.com/karma-yrb/ateliers-Bureautique/commit/4fab6ec72335fc7ef822b926fe3e33bc0d527f83))
* **modules:** link version badge to releases ([21fee96](https://github.com/karma-yrb/ateliers-Bureautique/commit/21fee96aee15ab353af4aed957768654408c226f))
* **modules:** persist release badge links ([d91b501](https://github.com/karma-yrb/ateliers-Bureautique/commit/d91b501802b2aad436cff05cbddb7c293ac2a592))
* **modules:** restaurer le bouton accueil bureautique ([6baae3c](https://github.com/karma-yrb/ateliers-Bureautique/commit/6baae3c0cdbc50310dbb4cb876d3c6abe997c9cd))
* **powerpoint:** align statement and result visuals in structured exercise data ([dfd3113](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd311327e2937e75e0731b8579dedb15ac66172))
* **release:** run root npm commands through cmd on windows ([3adb0f9](https://github.com/karma-yrb/ateliers-Bureautique/commit/3adb0f97055fe2656d741b4f5313f1cb01e694d1))
* **release:** support npm invocation on windows ([3fd0b20](https://github.com/karma-yrb/ateliers-Bureautique/commit/3fd0b20a544be9f0dc2cce6c58da1e950ea20b7d))
* **repo:** nettoie le backup et fiabilise le test html ([f3c1040](https://github.com/karma-yrb/ateliers-Bureautique/commit/f3c1040033d304bc63b5b9590a384efc8c727764))
* **ui:** corrige l icone du selecteur de dossier ([318113a](https://github.com/karma-yrb/ateliers-Bureautique/commit/318113a7cc5a1f1ec4f305ff471f33572290f8c8))
* **ui:** corrige les icones du menu utilisateur ([2051715](https://github.com/karma-yrb/ateliers-Bureautique/commit/2051715c9d252ce88a39f45fd213b0345b70ad75))
* **user-setup:** clarify account picker label ([e45fb8e](https://github.com/karma-yrb/ateliers-Bureautique/commit/e45fb8e7aaf948ba54d91ee8d6baceb67fdbcb8f))
* **ux:** affichage nom, étape lancement et reset section Préparer l'exercice ([cb59d55](https://github.com/karma-yrb/ateliers-Bureautique/commit/cb59d551856a72978c85759630695b28e9afc17d))
* **word-ex-032:** add missing source zip ([dfd15e0](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd15e09c68d52a5e74ac746d17a2390d647cc29))
* **word-ex-033:** clarifie description et etapes ([25a0c9c](https://github.com/karma-yrb/ateliers-Bureautique/commit/25a0c9c149006a31657706ea2effaca8f242ec44))
* **word-mise-en-colonne:** corrige le rendu et enrichit les consignes ([6dedbf9](https://github.com/karma-yrb/ateliers-Bureautique/commit/6dedbf97b578e2ead0b9a00372c26cf035045df4))
* **word:** repair misencoded completion icon ([3c3b0d3](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c3b0d3442fdba11927e2a96147444911f1e6f35))
* **workfile:** hide unusable open file button ([507a385](https://github.com/karma-yrb/ateliers-Bureautique/commit/507a3851b8d619e52429c401824ba82b0285bbbc))

## [1.13.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.7...v1.13.0) (2026-07-08)


### Features

* **availability:** add module and exercise activation overrides ([4efc581](https://github.com/karma-yrb/ateliers-Bureautique/commit/4efc58140c0faab68d850fe8eade10565b192165))
* **connected:** add deployment config, prefer server-backed user folders, and handle local/server progress conflicts ([52fd4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/52fd4f76c81dd68a45eee4534e86f07cbf0495c6))
* **connected:** add explicit local or server folder selection in user setup ([6fad7a2](https://github.com/karma-yrb/ateliers-Bureautique/commit/6fad7a2e1b2240c4bdca278984e9ce44bfd5e9d3))
* **connected:** clarify local and server folder actions in user setup ([12a32f3](https://github.com/karma-yrb/ateliers-Bureautique/commit/12a32f36b6ef6d487b38e7d6ab7791f52e9b61de))
* **connected:** guide local and server folder reuse in user setup ([11f82fe](https://github.com/karma-yrb/ateliers-Bureautique/commit/11f82fef1057f5aa0958b2cb7ed7b35aac726232))
* **core:** add exercise feedback and usability reports ([5db0fdb](https://github.com/karma-yrb/ateliers-Bureautique/commit/5db0fdb394d3f86b4c4be56ded3a40c6dd8d4d45))
* **header:** deplacer l'accueil bureautique dans le header ([50109fc](https://github.com/karma-yrb/ateliers-Bureautique/commit/50109fc5c1e87519350596edead3b0b31eedd139))
* **home:** refine landing page hero and enable PowerPoint ([c8261fb](https://github.com/karma-yrb/ateliers-Bureautique/commit/c8261fb968e333834906cc5978744948210a1d41))
* **modules:** ajouter le bouton accueil bureautique ([97fff79](https://github.com/karma-yrb/ateliers-Bureautique/commit/97fff799a2adb646f44c3f339130d9bcffd375a3))
* **powerpoint:** add powerpoint workshop ([ab2eebb](https://github.com/karma-yrb/ateliers-Bureautique/commit/ab2eebb2c6af3eb244d94b281712e243be6ecd5f))
* **theme:** personnalise l'identite visuelle des modules ([ac7c7b9](https://github.com/karma-yrb/ateliers-Bureautique/commit/ac7c7b931ce1e5856d48ea951eece20fe4b45a9d))


### Bug Fixes

* **deploy:** publish powerpoint page ([03f45c0](https://github.com/karma-yrb/ateliers-Bureautique/commit/03f45c09f46a823c104f519ea9df4f4baea95d43))
* **excel-ex-001:** add explicit captions for each result image ([3411f6e](https://github.com/karma-yrb/ateliers-Bureautique/commit/3411f6e29b035e84313dc719e608e1953eb58e36))
* **excel-ex-011:** harmonize steps into a single coherent list ([60bcc2f](https://github.com/karma-yrb/ateliers-Bureautique/commit/60bcc2f76859f8af8ac326a2a06355193a87cb6d))
* **excel-ex-016:** rewrite instructions to be clear and digestible ([1b82778](https://github.com/karma-yrb/ateliers-Bureautique/commit/1b82778c414b31062d3989599becc978340a53d7))
* **excel-ex-022:** add explicit decompression step and clearer workflow ([a1cac39](https://github.com/karma-yrb/ateliers-Bureautique/commit/a1cac3915940045e8816b16c5cc989f8761f4527))
* **excel-ex-026:** reorder workflow and end with icon insertion ([d185a1b](https://github.com/karma-yrb/ateliers-Bureautique/commit/d185a1b36e4a56734ec367bdd1cb7e91b4afcc90))
* **excel-ex-031:** rewrite unclear mixed text into actionable steps ([25b03d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/25b03d0c0dda624e16ebafc40837785c42625d43))
* **excel-ex-032:** clarify coccinelle and Louis Braille image insertion ([e6e5e4d](https://github.com/karma-yrb/ateliers-Bureautique/commit/e6e5e4d2ed103e0046f21286540acf7d02b60b6c))
* **excel-ex-033:** remove repeated decompression wording ([30023ed](https://github.com/karma-yrb/ateliers-Bureautique/commit/30023ed0845dffcec67b08606629d115654f0483))
* **excel-ex-037:** remove enonce image and normalize download link roles ([8a9880e](https://github.com/karma-yrb/ateliers-Bureautique/commit/8a9880e52d9b749cb82796f5f2247f4ab3715e69))
* **feedback:** align selected toggle colors ([8fe8295](https://github.com/karma-yrb/ateliers-Bureautique/commit/8fe8295b414b6bf58e1a1c5d38fc57845e8b898b))
* **header:** corriger le lien accueil bureautique ([e2aa251](https://github.com/karma-yrb/ateliers-Bureautique/commit/e2aa251be1b84b0b52e13eecef95bf44237923a9))
* **header:** corriger le retour vers l'accueil publie ([565a4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/565a4f74b9aab66da0ae191b3515e5333636bd74))
* **home:** disable powerpoint access ([c359c1f](https://github.com/karma-yrb/ateliers-Bureautique/commit/c359c1f86b4ba7a688fa169930b693c4a5858e15))
* **home:** hide powerpoint access ([aeb54f6](https://github.com/karma-yrb/ateliers-Bureautique/commit/aeb54f60d9599ad7643235f7cea843e4cae0703a))
* **homepage:** display global version badge ([8c35d9d](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c35d9deb38d8e6e737100df2260c6183d5d5e39))
* **home:** reactivate powerpoint access ([8c231a8](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c231a8df9d2690029e740b179d387b3c0ffa846))
* **home:** reduce disabled powerpoint opacity ([9f2255c](https://github.com/karma-yrb/ateliers-Bureautique/commit/9f2255ce946681515b2b7f804f656ca9b6e50cff))
* **modal:** unifie et simplifie la fin d'exercice ([334ba1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/334ba1e21d02ae259f897270a69ed5913c443201))
* **modules:** link version badge to releases ([4fab6ec](https://github.com/karma-yrb/ateliers-Bureautique/commit/4fab6ec72335fc7ef822b926fe3e33bc0d527f83))
* **modules:** link version badge to releases ([21fee96](https://github.com/karma-yrb/ateliers-Bureautique/commit/21fee96aee15ab353af4aed957768654408c226f))
* **modules:** persist release badge links ([d91b501](https://github.com/karma-yrb/ateliers-Bureautique/commit/d91b501802b2aad436cff05cbddb7c293ac2a592))
* **modules:** restaurer le bouton accueil bureautique ([6baae3c](https://github.com/karma-yrb/ateliers-Bureautique/commit/6baae3c0cdbc50310dbb4cb876d3c6abe997c9cd))
* **powerpoint:** align statement and result visuals in structured exercise data ([dfd3113](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd311327e2937e75e0731b8579dedb15ac66172))
* **release:** run root npm commands through cmd on windows ([3adb0f9](https://github.com/karma-yrb/ateliers-Bureautique/commit/3adb0f97055fe2656d741b4f5313f1cb01e694d1))
* **release:** support npm invocation on windows ([3fd0b20](https://github.com/karma-yrb/ateliers-Bureautique/commit/3fd0b20a544be9f0dc2cce6c58da1e950ea20b7d))
* **repo:** nettoie le backup et fiabilise le test html ([f3c1040](https://github.com/karma-yrb/ateliers-Bureautique/commit/f3c1040033d304bc63b5b9590a384efc8c727764))
* **ui:** corrige l icone du selecteur de dossier ([318113a](https://github.com/karma-yrb/ateliers-Bureautique/commit/318113a7cc5a1f1ec4f305ff471f33572290f8c8))
* **ui:** corrige les icones du menu utilisateur ([2051715](https://github.com/karma-yrb/ateliers-Bureautique/commit/2051715c9d252ce88a39f45fd213b0345b70ad75))
* **user-setup:** clarify account picker label ([e45fb8e](https://github.com/karma-yrb/ateliers-Bureautique/commit/e45fb8e7aaf948ba54d91ee8d6baceb67fdbcb8f))
* **ux:** affichage nom, étape lancement et reset section Préparer l'exercice ([cb59d55](https://github.com/karma-yrb/ateliers-Bureautique/commit/cb59d551856a72978c85759630695b28e9afc17d))
* **word:** repair misencoded completion icon ([3c3b0d3](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c3b0d3442fdba11927e2a96147444911f1e6f35))
* **workfile:** hide unusable open file button ([507a385](https://github.com/karma-yrb/ateliers-Bureautique/commit/507a3851b8d619e52429c401824ba82b0285bbbc))

## [1.12.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.7...v1.12.0) (2026-07-08)


### Features

* **availability:** add module and exercise activation overrides ([4efc581](https://github.com/karma-yrb/ateliers-Bureautique/commit/4efc58140c0faab68d850fe8eade10565b192165))
* **connected:** add deployment config, prefer server-backed user folders, and handle local/server progress conflicts ([52fd4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/52fd4f76c81dd68a45eee4534e86f07cbf0495c6))
* **connected:** add explicit local or server folder selection in user setup ([6fad7a2](https://github.com/karma-yrb/ateliers-Bureautique/commit/6fad7a2e1b2240c4bdca278984e9ce44bfd5e9d3))
* **connected:** clarify local and server folder actions in user setup ([12a32f3](https://github.com/karma-yrb/ateliers-Bureautique/commit/12a32f36b6ef6d487b38e7d6ab7791f52e9b61de))
* **connected:** guide local and server folder reuse in user setup ([11f82fe](https://github.com/karma-yrb/ateliers-Bureautique/commit/11f82fef1057f5aa0958b2cb7ed7b35aac726232))
* **core:** add exercise feedback and usability reports ([5db0fdb](https://github.com/karma-yrb/ateliers-Bureautique/commit/5db0fdb394d3f86b4c4be56ded3a40c6dd8d4d45))
* **header:** deplacer l'accueil bureautique dans le header ([50109fc](https://github.com/karma-yrb/ateliers-Bureautique/commit/50109fc5c1e87519350596edead3b0b31eedd139))
* **home:** refine landing page hero and enable PowerPoint ([c8261fb](https://github.com/karma-yrb/ateliers-Bureautique/commit/c8261fb968e333834906cc5978744948210a1d41))
* **modules:** ajouter le bouton accueil bureautique ([97fff79](https://github.com/karma-yrb/ateliers-Bureautique/commit/97fff799a2adb646f44c3f339130d9bcffd375a3))
* **powerpoint:** add powerpoint workshop ([ab2eebb](https://github.com/karma-yrb/ateliers-Bureautique/commit/ab2eebb2c6af3eb244d94b281712e243be6ecd5f))
* **theme:** personnalise l'identite visuelle des modules ([ac7c7b9](https://github.com/karma-yrb/ateliers-Bureautique/commit/ac7c7b931ce1e5856d48ea951eece20fe4b45a9d))


### Bug Fixes

* **deploy:** publish powerpoint page ([03f45c0](https://github.com/karma-yrb/ateliers-Bureautique/commit/03f45c09f46a823c104f519ea9df4f4baea95d43))
* **excel-ex-001:** add explicit captions for each result image ([3411f6e](https://github.com/karma-yrb/ateliers-Bureautique/commit/3411f6e29b035e84313dc719e608e1953eb58e36))
* **excel-ex-011:** harmonize steps into a single coherent list ([60bcc2f](https://github.com/karma-yrb/ateliers-Bureautique/commit/60bcc2f76859f8af8ac326a2a06355193a87cb6d))
* **excel-ex-016:** rewrite instructions to be clear and digestible ([1b82778](https://github.com/karma-yrb/ateliers-Bureautique/commit/1b82778c414b31062d3989599becc978340a53d7))
* **excel-ex-022:** add explicit decompression step and clearer workflow ([a1cac39](https://github.com/karma-yrb/ateliers-Bureautique/commit/a1cac3915940045e8816b16c5cc989f8761f4527))
* **excel-ex-026:** reorder workflow and end with icon insertion ([d185a1b](https://github.com/karma-yrb/ateliers-Bureautique/commit/d185a1b36e4a56734ec367bdd1cb7e91b4afcc90))
* **excel-ex-031:** rewrite unclear mixed text into actionable steps ([25b03d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/25b03d0c0dda624e16ebafc40837785c42625d43))
* **excel-ex-032:** clarify coccinelle and Louis Braille image insertion ([e6e5e4d](https://github.com/karma-yrb/ateliers-Bureautique/commit/e6e5e4d2ed103e0046f21286540acf7d02b60b6c))
* **excel-ex-033:** remove repeated decompression wording ([30023ed](https://github.com/karma-yrb/ateliers-Bureautique/commit/30023ed0845dffcec67b08606629d115654f0483))
* **excel-ex-037:** remove enonce image and normalize download link roles ([8a9880e](https://github.com/karma-yrb/ateliers-Bureautique/commit/8a9880e52d9b749cb82796f5f2247f4ab3715e69))
* **feedback:** align selected toggle colors ([8fe8295](https://github.com/karma-yrb/ateliers-Bureautique/commit/8fe8295b414b6bf58e1a1c5d38fc57845e8b898b))
* **header:** corriger le lien accueil bureautique ([e2aa251](https://github.com/karma-yrb/ateliers-Bureautique/commit/e2aa251be1b84b0b52e13eecef95bf44237923a9))
* **home:** disable powerpoint access ([c359c1f](https://github.com/karma-yrb/ateliers-Bureautique/commit/c359c1f86b4ba7a688fa169930b693c4a5858e15))
* **home:** hide powerpoint access ([aeb54f6](https://github.com/karma-yrb/ateliers-Bureautique/commit/aeb54f60d9599ad7643235f7cea843e4cae0703a))
* **homepage:** display global version badge ([8c35d9d](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c35d9deb38d8e6e737100df2260c6183d5d5e39))
* **home:** reactivate powerpoint access ([8c231a8](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c231a8df9d2690029e740b179d387b3c0ffa846))
* **home:** reduce disabled powerpoint opacity ([9f2255c](https://github.com/karma-yrb/ateliers-Bureautique/commit/9f2255ce946681515b2b7f804f656ca9b6e50cff))
* **modal:** unifie et simplifie la fin d'exercice ([334ba1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/334ba1e21d02ae259f897270a69ed5913c443201))
* **modules:** link version badge to releases ([4fab6ec](https://github.com/karma-yrb/ateliers-Bureautique/commit/4fab6ec72335fc7ef822b926fe3e33bc0d527f83))
* **modules:** link version badge to releases ([21fee96](https://github.com/karma-yrb/ateliers-Bureautique/commit/21fee96aee15ab353af4aed957768654408c226f))
* **modules:** persist release badge links ([d91b501](https://github.com/karma-yrb/ateliers-Bureautique/commit/d91b501802b2aad436cff05cbddb7c293ac2a592))
* **modules:** restaurer le bouton accueil bureautique ([6baae3c](https://github.com/karma-yrb/ateliers-Bureautique/commit/6baae3c0cdbc50310dbb4cb876d3c6abe997c9cd))
* **powerpoint:** align statement and result visuals in structured exercise data ([dfd3113](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd311327e2937e75e0731b8579dedb15ac66172))
* **release:** run root npm commands through cmd on windows ([3adb0f9](https://github.com/karma-yrb/ateliers-Bureautique/commit/3adb0f97055fe2656d741b4f5313f1cb01e694d1))
* **release:** support npm invocation on windows ([3fd0b20](https://github.com/karma-yrb/ateliers-Bureautique/commit/3fd0b20a544be9f0dc2cce6c58da1e950ea20b7d))
* **repo:** nettoie le backup et fiabilise le test html ([f3c1040](https://github.com/karma-yrb/ateliers-Bureautique/commit/f3c1040033d304bc63b5b9590a384efc8c727764))
* **ui:** corrige l icone du selecteur de dossier ([318113a](https://github.com/karma-yrb/ateliers-Bureautique/commit/318113a7cc5a1f1ec4f305ff471f33572290f8c8))
* **ui:** corrige les icones du menu utilisateur ([2051715](https://github.com/karma-yrb/ateliers-Bureautique/commit/2051715c9d252ce88a39f45fd213b0345b70ad75))
* **user-setup:** clarify account picker label ([e45fb8e](https://github.com/karma-yrb/ateliers-Bureautique/commit/e45fb8e7aaf948ba54d91ee8d6baceb67fdbcb8f))
* **ux:** affichage nom, étape lancement et reset section Préparer l'exercice ([cb59d55](https://github.com/karma-yrb/ateliers-Bureautique/commit/cb59d551856a72978c85759630695b28e9afc17d))
* **word:** repair misencoded completion icon ([3c3b0d3](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c3b0d3442fdba11927e2a96147444911f1e6f35))
* **workfile:** hide unusable open file button ([507a385](https://github.com/karma-yrb/ateliers-Bureautique/commit/507a3851b8d619e52429c401824ba82b0285bbbc))

## [1.11.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.7...v1.11.0) (2026-07-08)


### Features

* **availability:** add module and exercise activation overrides ([4efc581](https://github.com/karma-yrb/ateliers-Bureautique/commit/4efc58140c0faab68d850fe8eade10565b192165))
* **connected:** add deployment config, prefer server-backed user folders, and handle local/server progress conflicts ([52fd4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/52fd4f76c81dd68a45eee4534e86f07cbf0495c6))
* **connected:** add explicit local or server folder selection in user setup ([6fad7a2](https://github.com/karma-yrb/ateliers-Bureautique/commit/6fad7a2e1b2240c4bdca278984e9ce44bfd5e9d3))
* **connected:** clarify local and server folder actions in user setup ([12a32f3](https://github.com/karma-yrb/ateliers-Bureautique/commit/12a32f36b6ef6d487b38e7d6ab7791f52e9b61de))
* **connected:** guide local and server folder reuse in user setup ([11f82fe](https://github.com/karma-yrb/ateliers-Bureautique/commit/11f82fef1057f5aa0958b2cb7ed7b35aac726232))
* **core:** add exercise feedback and usability reports ([5db0fdb](https://github.com/karma-yrb/ateliers-Bureautique/commit/5db0fdb394d3f86b4c4be56ded3a40c6dd8d4d45))
* **header:** deplacer l'accueil bureautique dans le header ([50109fc](https://github.com/karma-yrb/ateliers-Bureautique/commit/50109fc5c1e87519350596edead3b0b31eedd139))
* **home:** refine landing page hero and enable PowerPoint ([c8261fb](https://github.com/karma-yrb/ateliers-Bureautique/commit/c8261fb968e333834906cc5978744948210a1d41))
* **modules:** ajouter le bouton accueil bureautique ([97fff79](https://github.com/karma-yrb/ateliers-Bureautique/commit/97fff799a2adb646f44c3f339130d9bcffd375a3))
* **powerpoint:** add powerpoint workshop ([ab2eebb](https://github.com/karma-yrb/ateliers-Bureautique/commit/ab2eebb2c6af3eb244d94b281712e243be6ecd5f))
* **theme:** personnalise l'identite visuelle des modules ([ac7c7b9](https://github.com/karma-yrb/ateliers-Bureautique/commit/ac7c7b931ce1e5856d48ea951eece20fe4b45a9d))


### Bug Fixes

* **deploy:** publish powerpoint page ([03f45c0](https://github.com/karma-yrb/ateliers-Bureautique/commit/03f45c09f46a823c104f519ea9df4f4baea95d43))
* **excel-ex-001:** add explicit captions for each result image ([3411f6e](https://github.com/karma-yrb/ateliers-Bureautique/commit/3411f6e29b035e84313dc719e608e1953eb58e36))
* **excel-ex-011:** harmonize steps into a single coherent list ([60bcc2f](https://github.com/karma-yrb/ateliers-Bureautique/commit/60bcc2f76859f8af8ac326a2a06355193a87cb6d))
* **excel-ex-016:** rewrite instructions to be clear and digestible ([1b82778](https://github.com/karma-yrb/ateliers-Bureautique/commit/1b82778c414b31062d3989599becc978340a53d7))
* **excel-ex-022:** add explicit decompression step and clearer workflow ([a1cac39](https://github.com/karma-yrb/ateliers-Bureautique/commit/a1cac3915940045e8816b16c5cc989f8761f4527))
* **excel-ex-026:** reorder workflow and end with icon insertion ([d185a1b](https://github.com/karma-yrb/ateliers-Bureautique/commit/d185a1b36e4a56734ec367bdd1cb7e91b4afcc90))
* **excel-ex-031:** rewrite unclear mixed text into actionable steps ([25b03d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/25b03d0c0dda624e16ebafc40837785c42625d43))
* **excel-ex-032:** clarify coccinelle and Louis Braille image insertion ([e6e5e4d](https://github.com/karma-yrb/ateliers-Bureautique/commit/e6e5e4d2ed103e0046f21286540acf7d02b60b6c))
* **excel-ex-033:** remove repeated decompression wording ([30023ed](https://github.com/karma-yrb/ateliers-Bureautique/commit/30023ed0845dffcec67b08606629d115654f0483))
* **excel-ex-037:** remove enonce image and normalize download link roles ([8a9880e](https://github.com/karma-yrb/ateliers-Bureautique/commit/8a9880e52d9b749cb82796f5f2247f4ab3715e69))
* **feedback:** align selected toggle colors ([8fe8295](https://github.com/karma-yrb/ateliers-Bureautique/commit/8fe8295b414b6bf58e1a1c5d38fc57845e8b898b))
* **home:** disable powerpoint access ([c359c1f](https://github.com/karma-yrb/ateliers-Bureautique/commit/c359c1f86b4ba7a688fa169930b693c4a5858e15))
* **home:** hide powerpoint access ([aeb54f6](https://github.com/karma-yrb/ateliers-Bureautique/commit/aeb54f60d9599ad7643235f7cea843e4cae0703a))
* **homepage:** display global version badge ([8c35d9d](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c35d9deb38d8e6e737100df2260c6183d5d5e39))
* **home:** reactivate powerpoint access ([8c231a8](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c231a8df9d2690029e740b179d387b3c0ffa846))
* **home:** reduce disabled powerpoint opacity ([9f2255c](https://github.com/karma-yrb/ateliers-Bureautique/commit/9f2255ce946681515b2b7f804f656ca9b6e50cff))
* **modal:** unifie et simplifie la fin d'exercice ([334ba1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/334ba1e21d02ae259f897270a69ed5913c443201))
* **modules:** link version badge to releases ([4fab6ec](https://github.com/karma-yrb/ateliers-Bureautique/commit/4fab6ec72335fc7ef822b926fe3e33bc0d527f83))
* **modules:** link version badge to releases ([21fee96](https://github.com/karma-yrb/ateliers-Bureautique/commit/21fee96aee15ab353af4aed957768654408c226f))
* **modules:** persist release badge links ([d91b501](https://github.com/karma-yrb/ateliers-Bureautique/commit/d91b501802b2aad436cff05cbddb7c293ac2a592))
* **modules:** restaurer le bouton accueil bureautique ([6baae3c](https://github.com/karma-yrb/ateliers-Bureautique/commit/6baae3c0cdbc50310dbb4cb876d3c6abe997c9cd))
* **powerpoint:** align statement and result visuals in structured exercise data ([dfd3113](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd311327e2937e75e0731b8579dedb15ac66172))
* **release:** run root npm commands through cmd on windows ([3adb0f9](https://github.com/karma-yrb/ateliers-Bureautique/commit/3adb0f97055fe2656d741b4f5313f1cb01e694d1))
* **release:** support npm invocation on windows ([3fd0b20](https://github.com/karma-yrb/ateliers-Bureautique/commit/3fd0b20a544be9f0dc2cce6c58da1e950ea20b7d))
* **ui:** corrige l icone du selecteur de dossier ([318113a](https://github.com/karma-yrb/ateliers-Bureautique/commit/318113a7cc5a1f1ec4f305ff471f33572290f8c8))
* **ui:** corrige les icones du menu utilisateur ([2051715](https://github.com/karma-yrb/ateliers-Bureautique/commit/2051715c9d252ce88a39f45fd213b0345b70ad75))
* **user-setup:** clarify account picker label ([e45fb8e](https://github.com/karma-yrb/ateliers-Bureautique/commit/e45fb8e7aaf948ba54d91ee8d6baceb67fdbcb8f))
* **ux:** affichage nom, étape lancement et reset section Préparer l'exercice ([cb59d55](https://github.com/karma-yrb/ateliers-Bureautique/commit/cb59d551856a72978c85759630695b28e9afc17d))
* **word:** repair misencoded completion icon ([3c3b0d3](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c3b0d3442fdba11927e2a96147444911f1e6f35))
* **workfile:** hide unusable open file button ([507a385](https://github.com/karma-yrb/ateliers-Bureautique/commit/507a3851b8d619e52429c401824ba82b0285bbbc))

## [1.10.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.7...v1.10.0) (2026-07-08)


### Features

* **availability:** add module and exercise activation overrides ([4efc581](https://github.com/karma-yrb/ateliers-Bureautique/commit/4efc58140c0faab68d850fe8eade10565b192165))
* **connected:** add deployment config, prefer server-backed user folders, and handle local/server progress conflicts ([52fd4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/52fd4f76c81dd68a45eee4534e86f07cbf0495c6))
* **connected:** add explicit local or server folder selection in user setup ([6fad7a2](https://github.com/karma-yrb/ateliers-Bureautique/commit/6fad7a2e1b2240c4bdca278984e9ce44bfd5e9d3))
* **connected:** clarify local and server folder actions in user setup ([12a32f3](https://github.com/karma-yrb/ateliers-Bureautique/commit/12a32f36b6ef6d487b38e7d6ab7791f52e9b61de))
* **connected:** guide local and server folder reuse in user setup ([11f82fe](https://github.com/karma-yrb/ateliers-Bureautique/commit/11f82fef1057f5aa0958b2cb7ed7b35aac726232))
* **core:** add exercise feedback and usability reports ([5db0fdb](https://github.com/karma-yrb/ateliers-Bureautique/commit/5db0fdb394d3f86b4c4be56ded3a40c6dd8d4d45))
* **home:** refine landing page hero and enable PowerPoint ([c8261fb](https://github.com/karma-yrb/ateliers-Bureautique/commit/c8261fb968e333834906cc5978744948210a1d41))
* **modules:** ajouter le bouton accueil bureautique ([97fff79](https://github.com/karma-yrb/ateliers-Bureautique/commit/97fff799a2adb646f44c3f339130d9bcffd375a3))
* **powerpoint:** add powerpoint workshop ([ab2eebb](https://github.com/karma-yrb/ateliers-Bureautique/commit/ab2eebb2c6af3eb244d94b281712e243be6ecd5f))
* **theme:** personnalise l'identite visuelle des modules ([ac7c7b9](https://github.com/karma-yrb/ateliers-Bureautique/commit/ac7c7b931ce1e5856d48ea951eece20fe4b45a9d))


### Bug Fixes

* **deploy:** publish powerpoint page ([03f45c0](https://github.com/karma-yrb/ateliers-Bureautique/commit/03f45c09f46a823c104f519ea9df4f4baea95d43))
* **excel-ex-001:** add explicit captions for each result image ([3411f6e](https://github.com/karma-yrb/ateliers-Bureautique/commit/3411f6e29b035e84313dc719e608e1953eb58e36))
* **excel-ex-011:** harmonize steps into a single coherent list ([60bcc2f](https://github.com/karma-yrb/ateliers-Bureautique/commit/60bcc2f76859f8af8ac326a2a06355193a87cb6d))
* **excel-ex-016:** rewrite instructions to be clear and digestible ([1b82778](https://github.com/karma-yrb/ateliers-Bureautique/commit/1b82778c414b31062d3989599becc978340a53d7))
* **excel-ex-022:** add explicit decompression step and clearer workflow ([a1cac39](https://github.com/karma-yrb/ateliers-Bureautique/commit/a1cac3915940045e8816b16c5cc989f8761f4527))
* **excel-ex-026:** reorder workflow and end with icon insertion ([d185a1b](https://github.com/karma-yrb/ateliers-Bureautique/commit/d185a1b36e4a56734ec367bdd1cb7e91b4afcc90))
* **excel-ex-031:** rewrite unclear mixed text into actionable steps ([25b03d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/25b03d0c0dda624e16ebafc40837785c42625d43))
* **excel-ex-032:** clarify coccinelle and Louis Braille image insertion ([e6e5e4d](https://github.com/karma-yrb/ateliers-Bureautique/commit/e6e5e4d2ed103e0046f21286540acf7d02b60b6c))
* **excel-ex-033:** remove repeated decompression wording ([30023ed](https://github.com/karma-yrb/ateliers-Bureautique/commit/30023ed0845dffcec67b08606629d115654f0483))
* **excel-ex-037:** remove enonce image and normalize download link roles ([8a9880e](https://github.com/karma-yrb/ateliers-Bureautique/commit/8a9880e52d9b749cb82796f5f2247f4ab3715e69))
* **feedback:** align selected toggle colors ([8fe8295](https://github.com/karma-yrb/ateliers-Bureautique/commit/8fe8295b414b6bf58e1a1c5d38fc57845e8b898b))
* **home:** disable powerpoint access ([c359c1f](https://github.com/karma-yrb/ateliers-Bureautique/commit/c359c1f86b4ba7a688fa169930b693c4a5858e15))
* **home:** hide powerpoint access ([aeb54f6](https://github.com/karma-yrb/ateliers-Bureautique/commit/aeb54f60d9599ad7643235f7cea843e4cae0703a))
* **homepage:** display global version badge ([8c35d9d](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c35d9deb38d8e6e737100df2260c6183d5d5e39))
* **home:** reactivate powerpoint access ([8c231a8](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c231a8df9d2690029e740b179d387b3c0ffa846))
* **home:** reduce disabled powerpoint opacity ([9f2255c](https://github.com/karma-yrb/ateliers-Bureautique/commit/9f2255ce946681515b2b7f804f656ca9b6e50cff))
* **modal:** unifie et simplifie la fin d'exercice ([334ba1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/334ba1e21d02ae259f897270a69ed5913c443201))
* **modules:** link version badge to releases ([4fab6ec](https://github.com/karma-yrb/ateliers-Bureautique/commit/4fab6ec72335fc7ef822b926fe3e33bc0d527f83))
* **modules:** link version badge to releases ([21fee96](https://github.com/karma-yrb/ateliers-Bureautique/commit/21fee96aee15ab353af4aed957768654408c226f))
* **modules:** persist release badge links ([d91b501](https://github.com/karma-yrb/ateliers-Bureautique/commit/d91b501802b2aad436cff05cbddb7c293ac2a592))
* **modules:** restaurer le bouton accueil bureautique ([6baae3c](https://github.com/karma-yrb/ateliers-Bureautique/commit/6baae3c0cdbc50310dbb4cb876d3c6abe997c9cd))
* **powerpoint:** align statement and result visuals in structured exercise data ([dfd3113](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd311327e2937e75e0731b8579dedb15ac66172))
* **release:** run root npm commands through cmd on windows ([3adb0f9](https://github.com/karma-yrb/ateliers-Bureautique/commit/3adb0f97055fe2656d741b4f5313f1cb01e694d1))
* **release:** support npm invocation on windows ([3fd0b20](https://github.com/karma-yrb/ateliers-Bureautique/commit/3fd0b20a544be9f0dc2cce6c58da1e950ea20b7d))
* **ui:** corrige l icone du selecteur de dossier ([318113a](https://github.com/karma-yrb/ateliers-Bureautique/commit/318113a7cc5a1f1ec4f305ff471f33572290f8c8))
* **ui:** corrige les icones du menu utilisateur ([2051715](https://github.com/karma-yrb/ateliers-Bureautique/commit/2051715c9d252ce88a39f45fd213b0345b70ad75))
* **user-setup:** clarify account picker label ([e45fb8e](https://github.com/karma-yrb/ateliers-Bureautique/commit/e45fb8e7aaf948ba54d91ee8d6baceb67fdbcb8f))
* **ux:** affichage nom, étape lancement et reset section Préparer l'exercice ([cb59d55](https://github.com/karma-yrb/ateliers-Bureautique/commit/cb59d551856a72978c85759630695b28e9afc17d))
* **word:** repair misencoded completion icon ([3c3b0d3](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c3b0d3442fdba11927e2a96147444911f1e6f35))
* **workfile:** hide unusable open file button ([507a385](https://github.com/karma-yrb/ateliers-Bureautique/commit/507a3851b8d619e52429c401824ba82b0285bbbc))

## [1.9.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.7...v1.9.0) (2026-07-08)


### Features

* **availability:** add module and exercise activation overrides ([4efc581](https://github.com/karma-yrb/ateliers-Bureautique/commit/4efc58140c0faab68d850fe8eade10565b192165))
* **connected:** add deployment config, prefer server-backed user folders, and handle local/server progress conflicts ([52fd4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/52fd4f76c81dd68a45eee4534e86f07cbf0495c6))
* **connected:** add explicit local or server folder selection in user setup ([6fad7a2](https://github.com/karma-yrb/ateliers-Bureautique/commit/6fad7a2e1b2240c4bdca278984e9ce44bfd5e9d3))
* **connected:** clarify local and server folder actions in user setup ([12a32f3](https://github.com/karma-yrb/ateliers-Bureautique/commit/12a32f36b6ef6d487b38e7d6ab7791f52e9b61de))
* **connected:** guide local and server folder reuse in user setup ([11f82fe](https://github.com/karma-yrb/ateliers-Bureautique/commit/11f82fef1057f5aa0958b2cb7ed7b35aac726232))
* **core:** add exercise feedback and usability reports ([5db0fdb](https://github.com/karma-yrb/ateliers-Bureautique/commit/5db0fdb394d3f86b4c4be56ded3a40c6dd8d4d45))
* **home:** refine landing page hero and enable PowerPoint ([c8261fb](https://github.com/karma-yrb/ateliers-Bureautique/commit/c8261fb968e333834906cc5978744948210a1d41))
* **modules:** ajouter le bouton accueil bureautique ([97fff79](https://github.com/karma-yrb/ateliers-Bureautique/commit/97fff799a2adb646f44c3f339130d9bcffd375a3))
* **powerpoint:** add powerpoint workshop ([ab2eebb](https://github.com/karma-yrb/ateliers-Bureautique/commit/ab2eebb2c6af3eb244d94b281712e243be6ecd5f))
* **theme:** personnalise l'identite visuelle des modules ([ac7c7b9](https://github.com/karma-yrb/ateliers-Bureautique/commit/ac7c7b931ce1e5856d48ea951eece20fe4b45a9d))


### Bug Fixes

* **deploy:** publish powerpoint page ([03f45c0](https://github.com/karma-yrb/ateliers-Bureautique/commit/03f45c09f46a823c104f519ea9df4f4baea95d43))
* **excel-ex-001:** add explicit captions for each result image ([3411f6e](https://github.com/karma-yrb/ateliers-Bureautique/commit/3411f6e29b035e84313dc719e608e1953eb58e36))
* **excel-ex-011:** harmonize steps into a single coherent list ([60bcc2f](https://github.com/karma-yrb/ateliers-Bureautique/commit/60bcc2f76859f8af8ac326a2a06355193a87cb6d))
* **excel-ex-016:** rewrite instructions to be clear and digestible ([1b82778](https://github.com/karma-yrb/ateliers-Bureautique/commit/1b82778c414b31062d3989599becc978340a53d7))
* **excel-ex-022:** add explicit decompression step and clearer workflow ([a1cac39](https://github.com/karma-yrb/ateliers-Bureautique/commit/a1cac3915940045e8816b16c5cc989f8761f4527))
* **excel-ex-026:** reorder workflow and end with icon insertion ([d185a1b](https://github.com/karma-yrb/ateliers-Bureautique/commit/d185a1b36e4a56734ec367bdd1cb7e91b4afcc90))
* **excel-ex-031:** rewrite unclear mixed text into actionable steps ([25b03d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/25b03d0c0dda624e16ebafc40837785c42625d43))
* **excel-ex-032:** clarify coccinelle and Louis Braille image insertion ([e6e5e4d](https://github.com/karma-yrb/ateliers-Bureautique/commit/e6e5e4d2ed103e0046f21286540acf7d02b60b6c))
* **excel-ex-033:** remove repeated decompression wording ([30023ed](https://github.com/karma-yrb/ateliers-Bureautique/commit/30023ed0845dffcec67b08606629d115654f0483))
* **excel-ex-037:** remove enonce image and normalize download link roles ([8a9880e](https://github.com/karma-yrb/ateliers-Bureautique/commit/8a9880e52d9b749cb82796f5f2247f4ab3715e69))
* **feedback:** align selected toggle colors ([8fe8295](https://github.com/karma-yrb/ateliers-Bureautique/commit/8fe8295b414b6bf58e1a1c5d38fc57845e8b898b))
* **home:** disable powerpoint access ([c359c1f](https://github.com/karma-yrb/ateliers-Bureautique/commit/c359c1f86b4ba7a688fa169930b693c4a5858e15))
* **home:** hide powerpoint access ([aeb54f6](https://github.com/karma-yrb/ateliers-Bureautique/commit/aeb54f60d9599ad7643235f7cea843e4cae0703a))
* **homepage:** display global version badge ([8c35d9d](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c35d9deb38d8e6e737100df2260c6183d5d5e39))
* **home:** reactivate powerpoint access ([8c231a8](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c231a8df9d2690029e740b179d387b3c0ffa846))
* **home:** reduce disabled powerpoint opacity ([9f2255c](https://github.com/karma-yrb/ateliers-Bureautique/commit/9f2255ce946681515b2b7f804f656ca9b6e50cff))
* **modal:** unifie et simplifie la fin d'exercice ([334ba1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/334ba1e21d02ae259f897270a69ed5913c443201))
* **modules:** link version badge to releases ([4fab6ec](https://github.com/karma-yrb/ateliers-Bureautique/commit/4fab6ec72335fc7ef822b926fe3e33bc0d527f83))
* **modules:** link version badge to releases ([21fee96](https://github.com/karma-yrb/ateliers-Bureautique/commit/21fee96aee15ab353af4aed957768654408c226f))
* **modules:** persist release badge links ([d91b501](https://github.com/karma-yrb/ateliers-Bureautique/commit/d91b501802b2aad436cff05cbddb7c293ac2a592))
* **powerpoint:** align statement and result visuals in structured exercise data ([dfd3113](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd311327e2937e75e0731b8579dedb15ac66172))
* **release:** run root npm commands through cmd on windows ([3adb0f9](https://github.com/karma-yrb/ateliers-Bureautique/commit/3adb0f97055fe2656d741b4f5313f1cb01e694d1))
* **release:** support npm invocation on windows ([3fd0b20](https://github.com/karma-yrb/ateliers-Bureautique/commit/3fd0b20a544be9f0dc2cce6c58da1e950ea20b7d))
* **ui:** corrige l icone du selecteur de dossier ([318113a](https://github.com/karma-yrb/ateliers-Bureautique/commit/318113a7cc5a1f1ec4f305ff471f33572290f8c8))
* **ui:** corrige les icones du menu utilisateur ([2051715](https://github.com/karma-yrb/ateliers-Bureautique/commit/2051715c9d252ce88a39f45fd213b0345b70ad75))
* **user-setup:** clarify account picker label ([e45fb8e](https://github.com/karma-yrb/ateliers-Bureautique/commit/e45fb8e7aaf948ba54d91ee8d6baceb67fdbcb8f))
* **ux:** affichage nom, étape lancement et reset section Préparer l'exercice ([cb59d55](https://github.com/karma-yrb/ateliers-Bureautique/commit/cb59d551856a72978c85759630695b28e9afc17d))
* **word:** repair misencoded completion icon ([3c3b0d3](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c3b0d3442fdba11927e2a96147444911f1e6f35))
* **workfile:** hide unusable open file button ([507a385](https://github.com/karma-yrb/ateliers-Bureautique/commit/507a3851b8d619e52429c401824ba82b0285bbbc))

## [1.8.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.7...v1.8.0) (2026-07-08)


### Features

* **availability:** add module and exercise activation overrides ([4efc581](https://github.com/karma-yrb/ateliers-Bureautique/commit/4efc58140c0faab68d850fe8eade10565b192165))
* **connected:** add deployment config, prefer server-backed user folders, and handle local/server progress conflicts ([52fd4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/52fd4f76c81dd68a45eee4534e86f07cbf0495c6))
* **connected:** add explicit local or server folder selection in user setup ([6fad7a2](https://github.com/karma-yrb/ateliers-Bureautique/commit/6fad7a2e1b2240c4bdca278984e9ce44bfd5e9d3))
* **connected:** clarify local and server folder actions in user setup ([12a32f3](https://github.com/karma-yrb/ateliers-Bureautique/commit/12a32f36b6ef6d487b38e7d6ab7791f52e9b61de))
* **connected:** guide local and server folder reuse in user setup ([11f82fe](https://github.com/karma-yrb/ateliers-Bureautique/commit/11f82fef1057f5aa0958b2cb7ed7b35aac726232))
* **core:** add exercise feedback and usability reports ([5db0fdb](https://github.com/karma-yrb/ateliers-Bureautique/commit/5db0fdb394d3f86b4c4be56ded3a40c6dd8d4d45))
* **home:** refine landing page hero and enable PowerPoint ([c8261fb](https://github.com/karma-yrb/ateliers-Bureautique/commit/c8261fb968e333834906cc5978744948210a1d41))
* **modules:** ajouter le bouton accueil bureautique ([97fff79](https://github.com/karma-yrb/ateliers-Bureautique/commit/97fff799a2adb646f44c3f339130d9bcffd375a3))
* **powerpoint:** add powerpoint workshop ([ab2eebb](https://github.com/karma-yrb/ateliers-Bureautique/commit/ab2eebb2c6af3eb244d94b281712e243be6ecd5f))
* **theme:** personnalise l'identite visuelle des modules ([ac7c7b9](https://github.com/karma-yrb/ateliers-Bureautique/commit/ac7c7b931ce1e5856d48ea951eece20fe4b45a9d))


### Bug Fixes

* **deploy:** publish powerpoint page ([03f45c0](https://github.com/karma-yrb/ateliers-Bureautique/commit/03f45c09f46a823c104f519ea9df4f4baea95d43))
* **excel-ex-001:** add explicit captions for each result image ([3411f6e](https://github.com/karma-yrb/ateliers-Bureautique/commit/3411f6e29b035e84313dc719e608e1953eb58e36))
* **excel-ex-011:** harmonize steps into a single coherent list ([60bcc2f](https://github.com/karma-yrb/ateliers-Bureautique/commit/60bcc2f76859f8af8ac326a2a06355193a87cb6d))
* **excel-ex-016:** rewrite instructions to be clear and digestible ([1b82778](https://github.com/karma-yrb/ateliers-Bureautique/commit/1b82778c414b31062d3989599becc978340a53d7))
* **excel-ex-022:** add explicit decompression step and clearer workflow ([a1cac39](https://github.com/karma-yrb/ateliers-Bureautique/commit/a1cac3915940045e8816b16c5cc989f8761f4527))
* **excel-ex-026:** reorder workflow and end with icon insertion ([d185a1b](https://github.com/karma-yrb/ateliers-Bureautique/commit/d185a1b36e4a56734ec367bdd1cb7e91b4afcc90))
* **excel-ex-031:** rewrite unclear mixed text into actionable steps ([25b03d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/25b03d0c0dda624e16ebafc40837785c42625d43))
* **excel-ex-032:** clarify coccinelle and Louis Braille image insertion ([e6e5e4d](https://github.com/karma-yrb/ateliers-Bureautique/commit/e6e5e4d2ed103e0046f21286540acf7d02b60b6c))
* **excel-ex-033:** remove repeated decompression wording ([30023ed](https://github.com/karma-yrb/ateliers-Bureautique/commit/30023ed0845dffcec67b08606629d115654f0483))
* **excel-ex-037:** remove enonce image and normalize download link roles ([8a9880e](https://github.com/karma-yrb/ateliers-Bureautique/commit/8a9880e52d9b749cb82796f5f2247f4ab3715e69))
* **feedback:** align selected toggle colors ([8fe8295](https://github.com/karma-yrb/ateliers-Bureautique/commit/8fe8295b414b6bf58e1a1c5d38fc57845e8b898b))
* **home:** disable powerpoint access ([c359c1f](https://github.com/karma-yrb/ateliers-Bureautique/commit/c359c1f86b4ba7a688fa169930b693c4a5858e15))
* **home:** hide powerpoint access ([aeb54f6](https://github.com/karma-yrb/ateliers-Bureautique/commit/aeb54f60d9599ad7643235f7cea843e4cae0703a))
* **homepage:** display global version badge ([8c35d9d](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c35d9deb38d8e6e737100df2260c6183d5d5e39))
* **home:** reactivate powerpoint access ([8c231a8](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c231a8df9d2690029e740b179d387b3c0ffa846))
* **home:** reduce disabled powerpoint opacity ([9f2255c](https://github.com/karma-yrb/ateliers-Bureautique/commit/9f2255ce946681515b2b7f804f656ca9b6e50cff))
* **modal:** unifie et simplifie la fin d'exercice ([334ba1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/334ba1e21d02ae259f897270a69ed5913c443201))
* **modules:** link version badge to releases ([4fab6ec](https://github.com/karma-yrb/ateliers-Bureautique/commit/4fab6ec72335fc7ef822b926fe3e33bc0d527f83))
* **modules:** link version badge to releases ([21fee96](https://github.com/karma-yrb/ateliers-Bureautique/commit/21fee96aee15ab353af4aed957768654408c226f))
* **modules:** persist release badge links ([d91b501](https://github.com/karma-yrb/ateliers-Bureautique/commit/d91b501802b2aad436cff05cbddb7c293ac2a592))
* **powerpoint:** align statement and result visuals in structured exercise data ([dfd3113](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd311327e2937e75e0731b8579dedb15ac66172))
* **release:** run root npm commands through cmd on windows ([3adb0f9](https://github.com/karma-yrb/ateliers-Bureautique/commit/3adb0f97055fe2656d741b4f5313f1cb01e694d1))
* **release:** support npm invocation on windows ([3fd0b20](https://github.com/karma-yrb/ateliers-Bureautique/commit/3fd0b20a544be9f0dc2cce6c58da1e950ea20b7d))
* **ui:** corrige l icone du selecteur de dossier ([318113a](https://github.com/karma-yrb/ateliers-Bureautique/commit/318113a7cc5a1f1ec4f305ff471f33572290f8c8))
* **ui:** corrige les icones du menu utilisateur ([2051715](https://github.com/karma-yrb/ateliers-Bureautique/commit/2051715c9d252ce88a39f45fd213b0345b70ad75))
* **user-setup:** clarify account picker label ([e45fb8e](https://github.com/karma-yrb/ateliers-Bureautique/commit/e45fb8e7aaf948ba54d91ee8d6baceb67fdbcb8f))
* **ux:** affichage nom, étape lancement et reset section Préparer l'exercice ([cb59d55](https://github.com/karma-yrb/ateliers-Bureautique/commit/cb59d551856a72978c85759630695b28e9afc17d))
* **word:** repair misencoded completion icon ([3c3b0d3](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c3b0d3442fdba11927e2a96147444911f1e6f35))
* **workfile:** hide unusable open file button ([507a385](https://github.com/karma-yrb/ateliers-Bureautique/commit/507a3851b8d619e52429c401824ba82b0285bbbc))

## [1.7.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.7...v1.7.0) (2026-07-08)


### Features

* **connected:** add deployment config, prefer server-backed user folders, and handle local/server progress conflicts ([52fd4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/52fd4f76c81dd68a45eee4534e86f07cbf0495c6))
* **connected:** add explicit local or server folder selection in user setup ([6fad7a2](https://github.com/karma-yrb/ateliers-Bureautique/commit/6fad7a2e1b2240c4bdca278984e9ce44bfd5e9d3))
* **connected:** clarify local and server folder actions in user setup ([12a32f3](https://github.com/karma-yrb/ateliers-Bureautique/commit/12a32f36b6ef6d487b38e7d6ab7791f52e9b61de))
* **connected:** guide local and server folder reuse in user setup ([11f82fe](https://github.com/karma-yrb/ateliers-Bureautique/commit/11f82fef1057f5aa0958b2cb7ed7b35aac726232))
* **core:** add exercise feedback and usability reports ([5db0fdb](https://github.com/karma-yrb/ateliers-Bureautique/commit/5db0fdb394d3f86b4c4be56ded3a40c6dd8d4d45))
* **home:** refine landing page hero and enable PowerPoint ([c8261fb](https://github.com/karma-yrb/ateliers-Bureautique/commit/c8261fb968e333834906cc5978744948210a1d41))
* **modules:** ajouter le bouton accueil bureautique ([97fff79](https://github.com/karma-yrb/ateliers-Bureautique/commit/97fff799a2adb646f44c3f339130d9bcffd375a3))
* **powerpoint:** add powerpoint workshop ([ab2eebb](https://github.com/karma-yrb/ateliers-Bureautique/commit/ab2eebb2c6af3eb244d94b281712e243be6ecd5f))


### Bug Fixes

* **deploy:** publish powerpoint page ([03f45c0](https://github.com/karma-yrb/ateliers-Bureautique/commit/03f45c09f46a823c104f519ea9df4f4baea95d43))
* **excel-ex-001:** add explicit captions for each result image ([3411f6e](https://github.com/karma-yrb/ateliers-Bureautique/commit/3411f6e29b035e84313dc719e608e1953eb58e36))
* **excel-ex-011:** harmonize steps into a single coherent list ([60bcc2f](https://github.com/karma-yrb/ateliers-Bureautique/commit/60bcc2f76859f8af8ac326a2a06355193a87cb6d))
* **excel-ex-016:** rewrite instructions to be clear and digestible ([1b82778](https://github.com/karma-yrb/ateliers-Bureautique/commit/1b82778c414b31062d3989599becc978340a53d7))
* **excel-ex-022:** add explicit decompression step and clearer workflow ([a1cac39](https://github.com/karma-yrb/ateliers-Bureautique/commit/a1cac3915940045e8816b16c5cc989f8761f4527))
* **excel-ex-026:** reorder workflow and end with icon insertion ([d185a1b](https://github.com/karma-yrb/ateliers-Bureautique/commit/d185a1b36e4a56734ec367bdd1cb7e91b4afcc90))
* **excel-ex-031:** rewrite unclear mixed text into actionable steps ([25b03d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/25b03d0c0dda624e16ebafc40837785c42625d43))
* **excel-ex-032:** clarify coccinelle and Louis Braille image insertion ([e6e5e4d](https://github.com/karma-yrb/ateliers-Bureautique/commit/e6e5e4d2ed103e0046f21286540acf7d02b60b6c))
* **excel-ex-033:** remove repeated decompression wording ([30023ed](https://github.com/karma-yrb/ateliers-Bureautique/commit/30023ed0845dffcec67b08606629d115654f0483))
* **excel-ex-037:** remove enonce image and normalize download link roles ([8a9880e](https://github.com/karma-yrb/ateliers-Bureautique/commit/8a9880e52d9b749cb82796f5f2247f4ab3715e69))
* **feedback:** align selected toggle colors ([8fe8295](https://github.com/karma-yrb/ateliers-Bureautique/commit/8fe8295b414b6bf58e1a1c5d38fc57845e8b898b))
* **home:** disable powerpoint access ([c359c1f](https://github.com/karma-yrb/ateliers-Bureautique/commit/c359c1f86b4ba7a688fa169930b693c4a5858e15))
* **home:** hide powerpoint access ([aeb54f6](https://github.com/karma-yrb/ateliers-Bureautique/commit/aeb54f60d9599ad7643235f7cea843e4cae0703a))
* **homepage:** display global version badge ([8c35d9d](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c35d9deb38d8e6e737100df2260c6183d5d5e39))
* **home:** reduce disabled powerpoint opacity ([9f2255c](https://github.com/karma-yrb/ateliers-Bureautique/commit/9f2255ce946681515b2b7f804f656ca9b6e50cff))
* **modal:** unifie et simplifie la fin d'exercice ([334ba1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/334ba1e21d02ae259f897270a69ed5913c443201))
* **modules:** link version badge to releases ([4fab6ec](https://github.com/karma-yrb/ateliers-Bureautique/commit/4fab6ec72335fc7ef822b926fe3e33bc0d527f83))
* **modules:** link version badge to releases ([21fee96](https://github.com/karma-yrb/ateliers-Bureautique/commit/21fee96aee15ab353af4aed957768654408c226f))
* **powerpoint:** align statement and result visuals in structured exercise data ([dfd3113](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd311327e2937e75e0731b8579dedb15ac66172))
* **release:** run root npm commands through cmd on windows ([3adb0f9](https://github.com/karma-yrb/ateliers-Bureautique/commit/3adb0f97055fe2656d741b4f5313f1cb01e694d1))
* **release:** support npm invocation on windows ([3fd0b20](https://github.com/karma-yrb/ateliers-Bureautique/commit/3fd0b20a544be9f0dc2cce6c58da1e950ea20b7d))
* **ui:** corrige l icone du selecteur de dossier ([318113a](https://github.com/karma-yrb/ateliers-Bureautique/commit/318113a7cc5a1f1ec4f305ff471f33572290f8c8))
* **ui:** corrige les icones du menu utilisateur ([2051715](https://github.com/karma-yrb/ateliers-Bureautique/commit/2051715c9d252ce88a39f45fd213b0345b70ad75))
* **user-setup:** clarify account picker label ([e45fb8e](https://github.com/karma-yrb/ateliers-Bureautique/commit/e45fb8e7aaf948ba54d91ee8d6baceb67fdbcb8f))
* **ux:** affichage nom, étape lancement et reset section Préparer l'exercice ([cb59d55](https://github.com/karma-yrb/ateliers-Bureautique/commit/cb59d551856a72978c85759630695b28e9afc17d))
* **word:** repair misencoded completion icon ([3c3b0d3](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c3b0d3442fdba11927e2a96147444911f1e6f35))
* **workfile:** hide unusable open file button ([507a385](https://github.com/karma-yrb/ateliers-Bureautique/commit/507a3851b8d619e52429c401824ba82b0285bbbc))

## [1.6.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.7...v1.6.0) (2026-07-08)


### Features

* **connected:** add deployment config, prefer server-backed user folders, and handle local/server progress conflicts ([52fd4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/52fd4f76c81dd68a45eee4534e86f07cbf0495c6))
* **connected:** add explicit local or server folder selection in user setup ([6fad7a2](https://github.com/karma-yrb/ateliers-Bureautique/commit/6fad7a2e1b2240c4bdca278984e9ce44bfd5e9d3))
* **connected:** clarify local and server folder actions in user setup ([12a32f3](https://github.com/karma-yrb/ateliers-Bureautique/commit/12a32f36b6ef6d487b38e7d6ab7791f52e9b61de))
* **connected:** guide local and server folder reuse in user setup ([11f82fe](https://github.com/karma-yrb/ateliers-Bureautique/commit/11f82fef1057f5aa0958b2cb7ed7b35aac726232))
* **core:** add exercise feedback and usability reports ([5db0fdb](https://github.com/karma-yrb/ateliers-Bureautique/commit/5db0fdb394d3f86b4c4be56ded3a40c6dd8d4d45))
* **home:** refine landing page hero and enable PowerPoint ([c8261fb](https://github.com/karma-yrb/ateliers-Bureautique/commit/c8261fb968e333834906cc5978744948210a1d41))
* **powerpoint:** add powerpoint workshop ([ab2eebb](https://github.com/karma-yrb/ateliers-Bureautique/commit/ab2eebb2c6af3eb244d94b281712e243be6ecd5f))


### Bug Fixes

* **deploy:** publish powerpoint page ([03f45c0](https://github.com/karma-yrb/ateliers-Bureautique/commit/03f45c09f46a823c104f519ea9df4f4baea95d43))
* **excel-ex-001:** add explicit captions for each result image ([3411f6e](https://github.com/karma-yrb/ateliers-Bureautique/commit/3411f6e29b035e84313dc719e608e1953eb58e36))
* **excel-ex-011:** harmonize steps into a single coherent list ([60bcc2f](https://github.com/karma-yrb/ateliers-Bureautique/commit/60bcc2f76859f8af8ac326a2a06355193a87cb6d))
* **excel-ex-016:** rewrite instructions to be clear and digestible ([1b82778](https://github.com/karma-yrb/ateliers-Bureautique/commit/1b82778c414b31062d3989599becc978340a53d7))
* **excel-ex-022:** add explicit decompression step and clearer workflow ([a1cac39](https://github.com/karma-yrb/ateliers-Bureautique/commit/a1cac3915940045e8816b16c5cc989f8761f4527))
* **excel-ex-026:** reorder workflow and end with icon insertion ([d185a1b](https://github.com/karma-yrb/ateliers-Bureautique/commit/d185a1b36e4a56734ec367bdd1cb7e91b4afcc90))
* **excel-ex-031:** rewrite unclear mixed text into actionable steps ([25b03d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/25b03d0c0dda624e16ebafc40837785c42625d43))
* **excel-ex-032:** clarify coccinelle and Louis Braille image insertion ([e6e5e4d](https://github.com/karma-yrb/ateliers-Bureautique/commit/e6e5e4d2ed103e0046f21286540acf7d02b60b6c))
* **excel-ex-033:** remove repeated decompression wording ([30023ed](https://github.com/karma-yrb/ateliers-Bureautique/commit/30023ed0845dffcec67b08606629d115654f0483))
* **excel-ex-037:** remove enonce image and normalize download link roles ([8a9880e](https://github.com/karma-yrb/ateliers-Bureautique/commit/8a9880e52d9b749cb82796f5f2247f4ab3715e69))
* **feedback:** align selected toggle colors ([8fe8295](https://github.com/karma-yrb/ateliers-Bureautique/commit/8fe8295b414b6bf58e1a1c5d38fc57845e8b898b))
* **home:** disable powerpoint access ([c359c1f](https://github.com/karma-yrb/ateliers-Bureautique/commit/c359c1f86b4ba7a688fa169930b693c4a5858e15))
* **home:** hide powerpoint access ([aeb54f6](https://github.com/karma-yrb/ateliers-Bureautique/commit/aeb54f60d9599ad7643235f7cea843e4cae0703a))
* **homepage:** display global version badge ([8c35d9d](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c35d9deb38d8e6e737100df2260c6183d5d5e39))
* **home:** reduce disabled powerpoint opacity ([9f2255c](https://github.com/karma-yrb/ateliers-Bureautique/commit/9f2255ce946681515b2b7f804f656ca9b6e50cff))
* **modal:** unifie et simplifie la fin d'exercice ([334ba1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/334ba1e21d02ae259f897270a69ed5913c443201))
* **modules:** link version badge to releases ([21fee96](https://github.com/karma-yrb/ateliers-Bureautique/commit/21fee96aee15ab353af4aed957768654408c226f))
* **powerpoint:** align statement and result visuals in structured exercise data ([dfd3113](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd311327e2937e75e0731b8579dedb15ac66172))
* **release:** run root npm commands through cmd on windows ([3adb0f9](https://github.com/karma-yrb/ateliers-Bureautique/commit/3adb0f97055fe2656d741b4f5313f1cb01e694d1))
* **release:** support npm invocation on windows ([3fd0b20](https://github.com/karma-yrb/ateliers-Bureautique/commit/3fd0b20a544be9f0dc2cce6c58da1e950ea20b7d))
* **ui:** corrige les icones du menu utilisateur ([2051715](https://github.com/karma-yrb/ateliers-Bureautique/commit/2051715c9d252ce88a39f45fd213b0345b70ad75))
* **user-setup:** clarify account picker label ([e45fb8e](https://github.com/karma-yrb/ateliers-Bureautique/commit/e45fb8e7aaf948ba54d91ee8d6baceb67fdbcb8f))
* **ux:** affichage nom, étape lancement et reset section Préparer l'exercice ([cb59d55](https://github.com/karma-yrb/ateliers-Bureautique/commit/cb59d551856a72978c85759630695b28e9afc17d))
* **word:** repair misencoded completion icon ([3c3b0d3](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c3b0d3442fdba11927e2a96147444911f1e6f35))
* **workfile:** hide unusable open file button ([507a385](https://github.com/karma-yrb/ateliers-Bureautique/commit/507a3851b8d619e52429c401824ba82b0285bbbc))

## [1.5.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.7...v1.5.0) (2026-07-08)


### Features

* **connected:** add deployment config, prefer server-backed user folders, and handle local/server progress conflicts ([52fd4f7](https://github.com/karma-yrb/ateliers-Bureautique/commit/52fd4f76c81dd68a45eee4534e86f07cbf0495c6))
* **connected:** add explicit local or server folder selection in user setup ([6fad7a2](https://github.com/karma-yrb/ateliers-Bureautique/commit/6fad7a2e1b2240c4bdca278984e9ce44bfd5e9d3))
* **connected:** clarify local and server folder actions in user setup ([12a32f3](https://github.com/karma-yrb/ateliers-Bureautique/commit/12a32f36b6ef6d487b38e7d6ab7791f52e9b61de))
* **connected:** guide local and server folder reuse in user setup ([11f82fe](https://github.com/karma-yrb/ateliers-Bureautique/commit/11f82fef1057f5aa0958b2cb7ed7b35aac726232))
* **core:** add exercise feedback and usability reports ([5db0fdb](https://github.com/karma-yrb/ateliers-Bureautique/commit/5db0fdb394d3f86b4c4be56ded3a40c6dd8d4d45))
* **home:** refine landing page hero and enable PowerPoint ([c8261fb](https://github.com/karma-yrb/ateliers-Bureautique/commit/c8261fb968e333834906cc5978744948210a1d41))
* **powerpoint:** add powerpoint workshop ([ab2eebb](https://github.com/karma-yrb/ateliers-Bureautique/commit/ab2eebb2c6af3eb244d94b281712e243be6ecd5f))


### Bug Fixes

* **deploy:** publish powerpoint page ([03f45c0](https://github.com/karma-yrb/ateliers-Bureautique/commit/03f45c09f46a823c104f519ea9df4f4baea95d43))
* **excel-ex-001:** add explicit captions for each result image ([3411f6e](https://github.com/karma-yrb/ateliers-Bureautique/commit/3411f6e29b035e84313dc719e608e1953eb58e36))
* **excel-ex-011:** harmonize steps into a single coherent list ([60bcc2f](https://github.com/karma-yrb/ateliers-Bureautique/commit/60bcc2f76859f8af8ac326a2a06355193a87cb6d))
* **excel-ex-016:** rewrite instructions to be clear and digestible ([1b82778](https://github.com/karma-yrb/ateliers-Bureautique/commit/1b82778c414b31062d3989599becc978340a53d7))
* **excel-ex-022:** add explicit decompression step and clearer workflow ([a1cac39](https://github.com/karma-yrb/ateliers-Bureautique/commit/a1cac3915940045e8816b16c5cc989f8761f4527))
* **excel-ex-026:** reorder workflow and end with icon insertion ([d185a1b](https://github.com/karma-yrb/ateliers-Bureautique/commit/d185a1b36e4a56734ec367bdd1cb7e91b4afcc90))
* **excel-ex-031:** rewrite unclear mixed text into actionable steps ([25b03d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/25b03d0c0dda624e16ebafc40837785c42625d43))
* **excel-ex-032:** clarify coccinelle and Louis Braille image insertion ([e6e5e4d](https://github.com/karma-yrb/ateliers-Bureautique/commit/e6e5e4d2ed103e0046f21286540acf7d02b60b6c))
* **excel-ex-033:** remove repeated decompression wording ([30023ed](https://github.com/karma-yrb/ateliers-Bureautique/commit/30023ed0845dffcec67b08606629d115654f0483))
* **excel-ex-037:** remove enonce image and normalize download link roles ([8a9880e](https://github.com/karma-yrb/ateliers-Bureautique/commit/8a9880e52d9b749cb82796f5f2247f4ab3715e69))
* **feedback:** align selected toggle colors ([8fe8295](https://github.com/karma-yrb/ateliers-Bureautique/commit/8fe8295b414b6bf58e1a1c5d38fc57845e8b898b))
* **home:** disable powerpoint access ([c359c1f](https://github.com/karma-yrb/ateliers-Bureautique/commit/c359c1f86b4ba7a688fa169930b693c4a5858e15))
* **home:** hide powerpoint access ([aeb54f6](https://github.com/karma-yrb/ateliers-Bureautique/commit/aeb54f60d9599ad7643235f7cea843e4cae0703a))
* **homepage:** display global version badge ([8c35d9d](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c35d9deb38d8e6e737100df2260c6183d5d5e39))
* **home:** reduce disabled powerpoint opacity ([9f2255c](https://github.com/karma-yrb/ateliers-Bureautique/commit/9f2255ce946681515b2b7f804f656ca9b6e50cff))
* **modal:** unifie et simplifie la fin d'exercice ([334ba1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/334ba1e21d02ae259f897270a69ed5913c443201))
* **modules:** link version badge to releases ([21fee96](https://github.com/karma-yrb/ateliers-Bureautique/commit/21fee96aee15ab353af4aed957768654408c226f))
* **powerpoint:** align statement and result visuals in structured exercise data ([dfd3113](https://github.com/karma-yrb/ateliers-Bureautique/commit/dfd311327e2937e75e0731b8579dedb15ac66172))
* **release:** run root npm commands through cmd on windows ([3adb0f9](https://github.com/karma-yrb/ateliers-Bureautique/commit/3adb0f97055fe2656d741b4f5313f1cb01e694d1))
* **release:** support npm invocation on windows ([3fd0b20](https://github.com/karma-yrb/ateliers-Bureautique/commit/3fd0b20a544be9f0dc2cce6c58da1e950ea20b7d))
* **user-setup:** clarify account picker label ([e45fb8e](https://github.com/karma-yrb/ateliers-Bureautique/commit/e45fb8e7aaf948ba54d91ee8d6baceb67fdbcb8f))
* **ux:** affichage nom, étape lancement et reset section Préparer l'exercice ([cb59d55](https://github.com/karma-yrb/ateliers-Bureautique/commit/cb59d551856a72978c85759630695b28e9afc17d))
* **word:** repair misencoded completion icon ([3c3b0d3](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c3b0d3442fdba11927e2a96147444911f1e6f35))
* **workfile:** hide unusable open file button ([507a385](https://github.com/karma-yrb/ateliers-Bureautique/commit/507a3851b8d619e52429c401824ba82b0285bbbc))

## [1.4.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.7...v1.4.0) (2026-07-07)


### Features

* **core:** add exercise feedback and usability reports ([5db0fdb](https://github.com/karma-yrb/ateliers-Bureautique/commit/5db0fdb394d3f86b4c4be56ded3a40c6dd8d4d45))
* **home:** refine landing page hero and enable PowerPoint ([c8261fb](https://github.com/karma-yrb/ateliers-Bureautique/commit/c8261fb968e333834906cc5978744948210a1d41))
* **powerpoint:** add powerpoint workshop ([ab2eebb](https://github.com/karma-yrb/ateliers-Bureautique/commit/ab2eebb2c6af3eb244d94b281712e243be6ecd5f))


### Bug Fixes

* **deploy:** publish powerpoint page ([03f45c0](https://github.com/karma-yrb/ateliers-Bureautique/commit/03f45c09f46a823c104f519ea9df4f4baea95d43))
* **excel-ex-001:** add explicit captions for each result image ([3411f6e](https://github.com/karma-yrb/ateliers-Bureautique/commit/3411f6e29b035e84313dc719e608e1953eb58e36))
* **excel-ex-011:** harmonize steps into a single coherent list ([60bcc2f](https://github.com/karma-yrb/ateliers-Bureautique/commit/60bcc2f76859f8af8ac326a2a06355193a87cb6d))
* **excel-ex-016:** rewrite instructions to be clear and digestible ([1b82778](https://github.com/karma-yrb/ateliers-Bureautique/commit/1b82778c414b31062d3989599becc978340a53d7))
* **excel-ex-022:** add explicit decompression step and clearer workflow ([a1cac39](https://github.com/karma-yrb/ateliers-Bureautique/commit/a1cac3915940045e8816b16c5cc989f8761f4527))
* **excel-ex-026:** reorder workflow and end with icon insertion ([d185a1b](https://github.com/karma-yrb/ateliers-Bureautique/commit/d185a1b36e4a56734ec367bdd1cb7e91b4afcc90))
* **excel-ex-031:** rewrite unclear mixed text into actionable steps ([25b03d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/25b03d0c0dda624e16ebafc40837785c42625d43))
* **excel-ex-032:** clarify coccinelle and Louis Braille image insertion ([e6e5e4d](https://github.com/karma-yrb/ateliers-Bureautique/commit/e6e5e4d2ed103e0046f21286540acf7d02b60b6c))
* **excel-ex-033:** remove repeated decompression wording ([30023ed](https://github.com/karma-yrb/ateliers-Bureautique/commit/30023ed0845dffcec67b08606629d115654f0483))
* **excel-ex-037:** remove enonce image and normalize download link roles ([8a9880e](https://github.com/karma-yrb/ateliers-Bureautique/commit/8a9880e52d9b749cb82796f5f2247f4ab3715e69))
* **feedback:** align selected toggle colors ([8fe8295](https://github.com/karma-yrb/ateliers-Bureautique/commit/8fe8295b414b6bf58e1a1c5d38fc57845e8b898b))
* **home:** hide powerpoint access ([aeb54f6](https://github.com/karma-yrb/ateliers-Bureautique/commit/aeb54f60d9599ad7643235f7cea843e4cae0703a))
* **homepage:** display global version badge ([8c35d9d](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c35d9deb38d8e6e737100df2260c6183d5d5e39))
* **modal:** unifie et simplifie la fin d'exercice ([334ba1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/334ba1e21d02ae259f897270a69ed5913c443201))
* **modules:** link version badge to releases ([21fee96](https://github.com/karma-yrb/ateliers-Bureautique/commit/21fee96aee15ab353af4aed957768654408c226f))
* **release:** run root npm commands through cmd on windows ([3adb0f9](https://github.com/karma-yrb/ateliers-Bureautique/commit/3adb0f97055fe2656d741b4f5313f1cb01e694d1))
* **release:** support npm invocation on windows ([3fd0b20](https://github.com/karma-yrb/ateliers-Bureautique/commit/3fd0b20a544be9f0dc2cce6c58da1e950ea20b7d))
* **user-setup:** clarify account picker label ([e45fb8e](https://github.com/karma-yrb/ateliers-Bureautique/commit/e45fb8e7aaf948ba54d91ee8d6baceb67fdbcb8f))
* **ux:** affichage nom, étape lancement et reset section Préparer l'exercice ([cb59d55](https://github.com/karma-yrb/ateliers-Bureautique/commit/cb59d551856a72978c85759630695b28e9afc17d))
* **word:** repair misencoded completion icon ([3c3b0d3](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c3b0d3442fdba11927e2a96147444911f1e6f35))
* **workfile:** hide unusable open file button ([507a385](https://github.com/karma-yrb/ateliers-Bureautique/commit/507a3851b8d619e52429c401824ba82b0285bbbc))

## [1.3.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.7...v1.3.0) (2026-07-07)


### Features

* **core:** add exercise feedback and usability reports ([5db0fdb](https://github.com/karma-yrb/ateliers-Bureautique/commit/5db0fdb394d3f86b4c4be56ded3a40c6dd8d4d45))
* **home:** refine landing page hero and enable PowerPoint ([c8261fb](https://github.com/karma-yrb/ateliers-Bureautique/commit/c8261fb968e333834906cc5978744948210a1d41))
* **powerpoint:** add powerpoint workshop ([ab2eebb](https://github.com/karma-yrb/ateliers-Bureautique/commit/ab2eebb2c6af3eb244d94b281712e243be6ecd5f))


### Bug Fixes

* **excel-ex-001:** add explicit captions for each result image ([3411f6e](https://github.com/karma-yrb/ateliers-Bureautique/commit/3411f6e29b035e84313dc719e608e1953eb58e36))
* **excel-ex-011:** harmonize steps into a single coherent list ([60bcc2f](https://github.com/karma-yrb/ateliers-Bureautique/commit/60bcc2f76859f8af8ac326a2a06355193a87cb6d))
* **excel-ex-016:** rewrite instructions to be clear and digestible ([1b82778](https://github.com/karma-yrb/ateliers-Bureautique/commit/1b82778c414b31062d3989599becc978340a53d7))
* **excel-ex-022:** add explicit decompression step and clearer workflow ([a1cac39](https://github.com/karma-yrb/ateliers-Bureautique/commit/a1cac3915940045e8816b16c5cc989f8761f4527))
* **excel-ex-026:** reorder workflow and end with icon insertion ([d185a1b](https://github.com/karma-yrb/ateliers-Bureautique/commit/d185a1b36e4a56734ec367bdd1cb7e91b4afcc90))
* **excel-ex-031:** rewrite unclear mixed text into actionable steps ([25b03d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/25b03d0c0dda624e16ebafc40837785c42625d43))
* **excel-ex-032:** clarify coccinelle and Louis Braille image insertion ([e6e5e4d](https://github.com/karma-yrb/ateliers-Bureautique/commit/e6e5e4d2ed103e0046f21286540acf7d02b60b6c))
* **excel-ex-033:** remove repeated decompression wording ([30023ed](https://github.com/karma-yrb/ateliers-Bureautique/commit/30023ed0845dffcec67b08606629d115654f0483))
* **excel-ex-037:** remove enonce image and normalize download link roles ([8a9880e](https://github.com/karma-yrb/ateliers-Bureautique/commit/8a9880e52d9b749cb82796f5f2247f4ab3715e69))
* **feedback:** align selected toggle colors ([8fe8295](https://github.com/karma-yrb/ateliers-Bureautique/commit/8fe8295b414b6bf58e1a1c5d38fc57845e8b898b))
* **homepage:** display global version badge ([8c35d9d](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c35d9deb38d8e6e737100df2260c6183d5d5e39))
* **modal:** unifie et simplifie la fin d'exercice ([334ba1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/334ba1e21d02ae259f897270a69ed5913c443201))
* **modules:** link version badge to releases ([21fee96](https://github.com/karma-yrb/ateliers-Bureautique/commit/21fee96aee15ab353af4aed957768654408c226f))
* **release:** run root npm commands through cmd on windows ([3adb0f9](https://github.com/karma-yrb/ateliers-Bureautique/commit/3adb0f97055fe2656d741b4f5313f1cb01e694d1))
* **release:** support npm invocation on windows ([3fd0b20](https://github.com/karma-yrb/ateliers-Bureautique/commit/3fd0b20a544be9f0dc2cce6c58da1e950ea20b7d))
* **user-setup:** clarify account picker label ([e45fb8e](https://github.com/karma-yrb/ateliers-Bureautique/commit/e45fb8e7aaf948ba54d91ee8d6baceb67fdbcb8f))
* **ux:** affichage nom, étape lancement et reset section Préparer l'exercice ([cb59d55](https://github.com/karma-yrb/ateliers-Bureautique/commit/cb59d551856a72978c85759630695b28e9afc17d))
* **word:** repair misencoded completion icon ([3c3b0d3](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c3b0d3442fdba11927e2a96147444911f1e6f35))

## [1.2.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.7...v1.2.0) (2026-07-07)


### Features

* **core:** add exercise feedback and usability reports ([5db0fdb](https://github.com/karma-yrb/ateliers-Bureautique/commit/5db0fdb394d3f86b4c4be56ded3a40c6dd8d4d45))
* **home:** refine landing page hero and enable PowerPoint ([c8261fb](https://github.com/karma-yrb/ateliers-Bureautique/commit/c8261fb968e333834906cc5978744948210a1d41))
* **powerpoint:** add powerpoint workshop ([ab2eebb](https://github.com/karma-yrb/ateliers-Bureautique/commit/ab2eebb2c6af3eb244d94b281712e243be6ecd5f))


### Bug Fixes

* **excel-ex-001:** add explicit captions for each result image ([3411f6e](https://github.com/karma-yrb/ateliers-Bureautique/commit/3411f6e29b035e84313dc719e608e1953eb58e36))
* **excel-ex-011:** harmonize steps into a single coherent list ([60bcc2f](https://github.com/karma-yrb/ateliers-Bureautique/commit/60bcc2f76859f8af8ac326a2a06355193a87cb6d))
* **excel-ex-016:** rewrite instructions to be clear and digestible ([1b82778](https://github.com/karma-yrb/ateliers-Bureautique/commit/1b82778c414b31062d3989599becc978340a53d7))
* **excel-ex-022:** add explicit decompression step and clearer workflow ([a1cac39](https://github.com/karma-yrb/ateliers-Bureautique/commit/a1cac3915940045e8816b16c5cc989f8761f4527))
* **excel-ex-026:** reorder workflow and end with icon insertion ([d185a1b](https://github.com/karma-yrb/ateliers-Bureautique/commit/d185a1b36e4a56734ec367bdd1cb7e91b4afcc90))
* **excel-ex-031:** rewrite unclear mixed text into actionable steps ([25b03d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/25b03d0c0dda624e16ebafc40837785c42625d43))
* **excel-ex-032:** clarify coccinelle and Louis Braille image insertion ([e6e5e4d](https://github.com/karma-yrb/ateliers-Bureautique/commit/e6e5e4d2ed103e0046f21286540acf7d02b60b6c))
* **excel-ex-033:** remove repeated decompression wording ([30023ed](https://github.com/karma-yrb/ateliers-Bureautique/commit/30023ed0845dffcec67b08606629d115654f0483))
* **excel-ex-037:** remove enonce image and normalize download link roles ([8a9880e](https://github.com/karma-yrb/ateliers-Bureautique/commit/8a9880e52d9b749cb82796f5f2247f4ab3715e69))
* **feedback:** align selected toggle colors ([8fe8295](https://github.com/karma-yrb/ateliers-Bureautique/commit/8fe8295b414b6bf58e1a1c5d38fc57845e8b898b))
* **homepage:** display global version badge ([8c35d9d](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c35d9deb38d8e6e737100df2260c6183d5d5e39))
* **modal:** unifie et simplifie la fin d'exercice ([334ba1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/334ba1e21d02ae259f897270a69ed5913c443201))
* **modules:** link version badge to releases ([21fee96](https://github.com/karma-yrb/ateliers-Bureautique/commit/21fee96aee15ab353af4aed957768654408c226f))
* **release:** run root npm commands through cmd on windows ([3adb0f9](https://github.com/karma-yrb/ateliers-Bureautique/commit/3adb0f97055fe2656d741b4f5313f1cb01e694d1))
* **release:** support npm invocation on windows ([3fd0b20](https://github.com/karma-yrb/ateliers-Bureautique/commit/3fd0b20a544be9f0dc2cce6c58da1e950ea20b7d))
* **user-setup:** clarify account picker label ([e45fb8e](https://github.com/karma-yrb/ateliers-Bureautique/commit/e45fb8e7aaf948ba54d91ee8d6baceb67fdbcb8f))
* **ux:** affichage nom, étape lancement et reset section Préparer l'exercice ([cb59d55](https://github.com/karma-yrb/ateliers-Bureautique/commit/cb59d551856a72978c85759630695b28e9afc17d))
* **word:** repair misencoded completion icon ([3c3b0d3](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c3b0d3442fdba11927e2a96147444911f1e6f35))

## [1.1.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.7...v1.1.0) (2026-07-07)


### Features

* **core:** add exercise feedback and usability reports ([5db0fdb](https://github.com/karma-yrb/ateliers-Bureautique/commit/5db0fdb394d3f86b4c4be56ded3a40c6dd8d4d45))
* **home:** refine landing page hero and enable PowerPoint ([c8261fb](https://github.com/karma-yrb/ateliers-Bureautique/commit/c8261fb968e333834906cc5978744948210a1d41))
* **powerpoint:** add powerpoint workshop ([ab2eebb](https://github.com/karma-yrb/ateliers-Bureautique/commit/ab2eebb2c6af3eb244d94b281712e243be6ecd5f))


### Bug Fixes

* **excel-ex-001:** add explicit captions for each result image ([3411f6e](https://github.com/karma-yrb/ateliers-Bureautique/commit/3411f6e29b035e84313dc719e608e1953eb58e36))
* **excel-ex-011:** harmonize steps into a single coherent list ([60bcc2f](https://github.com/karma-yrb/ateliers-Bureautique/commit/60bcc2f76859f8af8ac326a2a06355193a87cb6d))
* **excel-ex-016:** rewrite instructions to be clear and digestible ([1b82778](https://github.com/karma-yrb/ateliers-Bureautique/commit/1b82778c414b31062d3989599becc978340a53d7))
* **excel-ex-022:** add explicit decompression step and clearer workflow ([a1cac39](https://github.com/karma-yrb/ateliers-Bureautique/commit/a1cac3915940045e8816b16c5cc989f8761f4527))
* **excel-ex-026:** reorder workflow and end with icon insertion ([d185a1b](https://github.com/karma-yrb/ateliers-Bureautique/commit/d185a1b36e4a56734ec367bdd1cb7e91b4afcc90))
* **excel-ex-031:** rewrite unclear mixed text into actionable steps ([25b03d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/25b03d0c0dda624e16ebafc40837785c42625d43))
* **excel-ex-032:** clarify coccinelle and Louis Braille image insertion ([e6e5e4d](https://github.com/karma-yrb/ateliers-Bureautique/commit/e6e5e4d2ed103e0046f21286540acf7d02b60b6c))
* **excel-ex-033:** remove repeated decompression wording ([30023ed](https://github.com/karma-yrb/ateliers-Bureautique/commit/30023ed0845dffcec67b08606629d115654f0483))
* **excel-ex-037:** remove enonce image and normalize download link roles ([8a9880e](https://github.com/karma-yrb/ateliers-Bureautique/commit/8a9880e52d9b749cb82796f5f2247f4ab3715e69))
* **feedback:** align selected toggle colors ([8fe8295](https://github.com/karma-yrb/ateliers-Bureautique/commit/8fe8295b414b6bf58e1a1c5d38fc57845e8b898b))
* **homepage:** display global version badge ([8c35d9d](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c35d9deb38d8e6e737100df2260c6183d5d5e39))
* **modal:** unifie et simplifie la fin d'exercice ([334ba1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/334ba1e21d02ae259f897270a69ed5913c443201))
* **modules:** link version badge to releases ([21fee96](https://github.com/karma-yrb/ateliers-Bureautique/commit/21fee96aee15ab353af4aed957768654408c226f))
* **release:** run root npm commands through cmd on windows ([3adb0f9](https://github.com/karma-yrb/ateliers-Bureautique/commit/3adb0f97055fe2656d741b4f5313f1cb01e694d1))
* **release:** support npm invocation on windows ([3fd0b20](https://github.com/karma-yrb/ateliers-Bureautique/commit/3fd0b20a544be9f0dc2cce6c58da1e950ea20b7d))
* **user-setup:** clarify account picker label ([e45fb8e](https://github.com/karma-yrb/ateliers-Bureautique/commit/e45fb8e7aaf948ba54d91ee8d6baceb67fdbcb8f))
* **ux:** affichage nom, étape lancement et reset section Préparer l'exercice ([cb59d55](https://github.com/karma-yrb/ateliers-Bureautique/commit/cb59d551856a72978c85759630695b28e9afc17d))
* **word:** repair misencoded completion icon ([3c3b0d3](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c3b0d3442fdba11927e2a96147444911f1e6f35))

## [1.0.0](https://github.com/karma-yrb/ateliers-Bureautique/compare/v0.1.7...v1.0.0) (2026-07-07)


### Features

* **core:** add exercise feedback and usability reports ([5db0fdb](https://github.com/karma-yrb/ateliers-Bureautique/commit/5db0fdb394d3f86b4c4be56ded3a40c6dd8d4d45))
* **powerpoint:** add powerpoint workshop ([ab2eebb](https://github.com/karma-yrb/ateliers-Bureautique/commit/ab2eebb2c6af3eb244d94b281712e243be6ecd5f))


### Bug Fixes

* **excel-ex-001:** add explicit captions for each result image ([3411f6e](https://github.com/karma-yrb/ateliers-Bureautique/commit/3411f6e29b035e84313dc719e608e1953eb58e36))
* **excel-ex-011:** harmonize steps into a single coherent list ([60bcc2f](https://github.com/karma-yrb/ateliers-Bureautique/commit/60bcc2f76859f8af8ac326a2a06355193a87cb6d))
* **excel-ex-016:** rewrite instructions to be clear and digestible ([1b82778](https://github.com/karma-yrb/ateliers-Bureautique/commit/1b82778c414b31062d3989599becc978340a53d7))
* **excel-ex-022:** add explicit decompression step and clearer workflow ([a1cac39](https://github.com/karma-yrb/ateliers-Bureautique/commit/a1cac3915940045e8816b16c5cc989f8761f4527))
* **excel-ex-026:** reorder workflow and end with icon insertion ([d185a1b](https://github.com/karma-yrb/ateliers-Bureautique/commit/d185a1b36e4a56734ec367bdd1cb7e91b4afcc90))
* **excel-ex-031:** rewrite unclear mixed text into actionable steps ([25b03d0](https://github.com/karma-yrb/ateliers-Bureautique/commit/25b03d0c0dda624e16ebafc40837785c42625d43))
* **excel-ex-032:** clarify coccinelle and Louis Braille image insertion ([e6e5e4d](https://github.com/karma-yrb/ateliers-Bureautique/commit/e6e5e4d2ed103e0046f21286540acf7d02b60b6c))
* **excel-ex-033:** remove repeated decompression wording ([30023ed](https://github.com/karma-yrb/ateliers-Bureautique/commit/30023ed0845dffcec67b08606629d115654f0483))
* **excel-ex-037:** remove enonce image and normalize download link roles ([8a9880e](https://github.com/karma-yrb/ateliers-Bureautique/commit/8a9880e52d9b749cb82796f5f2247f4ab3715e69))
* **feedback:** align selected toggle colors ([8fe8295](https://github.com/karma-yrb/ateliers-Bureautique/commit/8fe8295b414b6bf58e1a1c5d38fc57845e8b898b))
* **homepage:** display global version badge ([8c35d9d](https://github.com/karma-yrb/ateliers-Bureautique/commit/8c35d9deb38d8e6e737100df2260c6183d5d5e39))
* **modal:** unifie et simplifie la fin d'exercice ([334ba1e](https://github.com/karma-yrb/ateliers-Bureautique/commit/334ba1e21d02ae259f897270a69ed5913c443201))
* **release:** run root npm commands through cmd on windows ([3adb0f9](https://github.com/karma-yrb/ateliers-Bureautique/commit/3adb0f97055fe2656d741b4f5313f1cb01e694d1))
* **release:** support npm invocation on windows ([3fd0b20](https://github.com/karma-yrb/ateliers-Bureautique/commit/3fd0b20a544be9f0dc2cce6c58da1e950ea20b7d))
* **user-setup:** clarify account picker label ([e45fb8e](https://github.com/karma-yrb/ateliers-Bureautique/commit/e45fb8e7aaf948ba54d91ee8d6baceb67fdbcb8f))
* **ux:** affichage nom, étape lancement et reset section Préparer l'exercice ([cb59d55](https://github.com/karma-yrb/ateliers-Bureautique/commit/cb59d551856a72978c85759630695b28e9afc17d))
* **word:** repair misencoded completion icon ([3c3b0d3](https://github.com/karma-yrb/ateliers-Bureautique/commit/3c3b0d3442fdba11927e2a96147444911f1e6f35))
