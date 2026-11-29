# Publier Frigourmand sur Google Play et l'installer sur Android

Ce guide suit l'ordre des opérations. Les étapes 1, 2 et 5 se font dans les sites Google et GitHub ; les autres sont automatiques.

## 1. Créer le compte développeur Google Play (une fois)

- Va sur https://play.google.com/console et crée un compte développeur.
- Frais unique : 25 $.
- Google demande une vérification d'identité (pièce d'identité, adresse). Compte quelques jours.

## 2. Ajouter les secrets de signature sur GitHub (une fois)

La clé de signature est dans les fichiers remis avec ce guide (`frigourmand-upload.jks` et `secrets-github-frigourmand.txt`). Garde le fichier `.jks` en lieu sûr : sans lui, impossible de publier les mises à jour.

Sur https://github.com/unyti/frigourmand :
Settings > Secrets and variables > Actions > New repository secret. Crée ces quatre secrets, avec les valeurs du fichier `secrets-github-frigourmand.txt` :

| Nom du secret | Valeur |
|---|---|
| `FRIGOURMAND_KEYSTORE_B64` | la longue ligne « KEYSTORE_B64 » |
| `FRIGOURMAND_KEYSTORE_MDP` | le mot de passe du fichier (MDP_STORE) |
| `FRIGOURMAND_ALIAS` | `frigourmand` |
| `FRIGOURMAND_ALIAS_MDP` | le mot de passe de la clé (MDP_CLE) |

Une fois les secrets créés, supprime le fichier `secrets-github-frigourmand.txt` de ton dossier Téléchargements.

## 3. Construire l'application Android

- Sur GitHub, onglet Actions > « Android » > « Run workflow ».
- Une fois terminé (environ 10 minutes), deux fichiers apparaissent dans la release `v0.12.0` :
  - `Frigourmand-0.12.0.aab` : le fichier à envoyer à Google Play.
  - `Frigourmand-0.12.0.apk` : installation directe, sans Play Store (voir la fin du guide).

## 4. Créer l'application dans la Console Google Play

- Créer une application : nom « Frigourmand », langue française, application gratuite.
- Déclarations (règles, export US) : tout cocher « oui » pour les cas standards.
- Fiche du Play Store : copie les textes de `docs/play/FICHE-PLAY-STORE.md`.
- Icône 512 : `docs/play/icone-512.png`.
- Captures d'écran : au moins deux, prises sur ton téléphone.
- Politique de confidentialité : l'adresse du fichier `docs/play/POLITIQUE-CONFIDENTIALITE.md` sur GitHub. Si le dépôt est privé, il faut la publier ailleurs (demande-moi, je m'en occupe).
- Contenu de l'application : questionnaire de classification (réponses « non » partout, c'est une appli de cuisine), public cible (tous publics, pas pour enfants), « Sécurité des données » (aucune donnée collectée).

## 5. Installer l'appli sur ton Android via le test interne

C'est le moyen le plus rapide : pas de revue complète, et l'appli s'installe depuis le Play Store.

- Console Google Play > ton application > Test > Test interne > Créer une version.
- Importer `Frigourmand-0.12.0.aab`. Accepter « Play App Signing » (Google gère la clé finale ; la clé remise est la clé de téléchargement).
- Ajouter ton adresse Gmail dans les testeurs, puis copier le lien d'invitation.
- Ouvre le lien sur ton Android, accepte d'être testeur, puis installe Frigourmand depuis le Play Store.

Pour que tout le monde puisse la trouver : passer en « Production ». Pour un compte personnel récent, Google demande en plus un test fermé avec au moins 12 testeurs pendant 14 jours. Vérifie cette exigence dans la console au moment de publier.

## 6. Mettre à jour

- Modifie le numéro de version dans `package.json` (par exemple 0.12.1), puis envoie les modifications sur `master`.
- Le workflow Android construit un nouvel AAB, à importer dans la console (piste de test ou production).
- Les mises à jour du desktop passent par le workflow Windows habituel : elles ne concernent pas Google Play.
- Sur Android via Play, les mises à jour sont automatiques dès que la nouvelle version est publiée.

## Installation directe (sans Play Store), facultatif

- Télécharge `Frigourmand-0.12.0.apk` sur le téléphone depuis la release GitHub.
- Autorise l'installation depuis cette source quand Android le demande, puis installe.
- Pas de mise à jour automatique dans ce cas : il faut réinstaller le nouvel APK.
