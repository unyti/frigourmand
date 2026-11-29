# Journal des versions

## 0.13.1 — 29 novembre 2026

- **Thème sombre** : nouvelle palette graphite, plus neutre, avec des accents chauds et des contrastes vérifiés.
- Le bouton de thème affiche désormais l'action proposée (« Mode sombre » ou « Mode clair »).
- Chiffres en graphies alignées (lining), plus lisibles que les chiffres en bas de casse.
- Test automatique d'accessibilité en thème sombre ajouté à `npm test`.

## 0.13.0 — 29 novembre 2026

- **Nettoyage** : les comptes, la synchronisation et le serveur sont retirés du code (ils n'étaient plus utilisés depuis
  la 0.12). L'appli ne contient plus de dépendance à un service extérieur.
- L'écran de présentation d'avant connexion est retiré : l'appli s'ouvre directement sur l'accueil.
- Correctif : en mode sans compte, l'indicateur « Connexion au serveur… » n'apparaît plus.
- Tests automatiques de la page Recettes (filtres, recherche, favoris, fiches, accessibilité), lancés par `npm test`.
- Migration de la base : la table de file d'attente de synchronisation est supprimée (elle était vide).

## 0.12.1 — 29 novembre 2026

- Correctif : en mode sans compte, l'indicateur « Connexion au serveur… » n'apparaît plus dans l'en-tête.

## 0.12.0 — 11 octobre 2026

- **Plus de connexion obligatoire** : l'appli s'ouvre directement, sans compte ni serveur. Les données sont enregistrées
  sur cet ordinateur (pense à utiliser « Exporter » dans Paramètres pour en garder une sauvegarde).
- Au premier lancement, les données du dernier compte utilisé sur l'ordinateur (garde-manger, listes, favoris, recettes
  perso, réglages) sont reprises automatiquement.
- Les comptes et la synchronisation restent dans le code, désactivés : on pourra les réactiver avec un nouveau serveur
  (`main/configuration.js`, `COMPTES: true`).

## 0.11.0 — 2 octobre 2026

- **Relecture complète des 1 010 recettes**, une par une (environ 770 modifiées) :
  - chaque cuisson indique sa **durée** et sa **puissance** (feu vif, moyen ou doux ; température du four rappelée
    dans l'étape de cuisson elle-même ; eau bouillante ou frémissante ; température de friture) ;
  - « le temps indiqué sur le paquet » est remplacé par une durée chiffrée (pâtes, riz, nouilles, gnocchis) ;
  - repères de cuisson ajoutés (pointe du couteau, température à cœur, saignant / à point / bien cuit) ;
  - temps totaux recalculés d'après les étapes ; quantités et ingrédients manquants corrigés.
- Nouveaux ingrédients : praliné (pâte) et semoule fine de blé.

## 0.10.0 — 2 octobre 2026

- **1 010 recettes** (342 nouvelles) : les variantes courantes des grands classiques.
  - 26 pizzas et flammekueches (chorizo, 4 fromages, calzone, chèvre-miel, savoyarde…), 16 quiches et tartes salées,
    10 cakes salés, 11 feuilletés et tourtes ;
  - 39 plats de pâtes (au chorizo, pesto-poulet, saumon, 4 fromages, one-pot…), 14 risottos, gnocchis, nouilles sautées ;
  - 69 plats du quotidien (poêlées, woks, currys, plats au chorizo, poissons simples, plats sur une plaque) ;
  - 77 sandwichs, croques, burgers, wraps, omelettes, gratins et galettes ;
  - 46 desserts et goûters, 21 recettes d'apéritif.

## 0.9.2 — 27 septembre 2026

- **Conserves de tomate** : pulpe (tomates concassées), tomates pelées, coulis et sauce tomate en bocal peuvent se
  remplacer entre elles (signalé « à adapter » quand ce n'est pas l'équivalent exact).
- Le **concentré de tomate** devient facultatif dans les recettes qui contiennent déjà des tomates (bolognaise, chili…),
  et peut être remplacé par du coulis, de la pulpe ou de la sauce tomate ailleurs.
- **22 nouvelles recettes** à base de sauce tomate, coulis, pulpe ou tomates pelées (pâtes express, gnocchis à la
  sorrentine, saucisses sauce tomate, cabillaud à la tomate, amatriciana, penne rosa, riz à l'espagnole…) : 668 recettes.

## 0.9.1 — 27 septembre 2026

- **Remplacements « à adapter »** : quand l'ingrédient qui remplace change le goût ou la texture (vinaigre balsamique
  au lieu du vinaigre de vin, ail en poudre au lieu d'ail frais, oignon au lieu d'échalote, crème épaisse au lieu de
  crème liquide…), la recette reste proposée mais c'est indiqué dès la liste des recettes et sur les cartes de l'accueil.
  Les recettes sans adaptation passent en premier. Les remplacements vraiment équivalents (pâtes pour des spaghetti,
  emmental pour du fromage râpé…) restent discrets et ne sont indiqués que sur la fiche.

## 0.9.0 — 27 septembre 2026

- **646 recettes** (254 nouvelles recettes simples, souvent 2 à 6 ingrédients) : melon-feta-menthe, melon au jambon cru,
  salade de pastèque, radis beurre, camembert rôti, galettes de sarrasin, bavette à l'échalote, sardines grillées,
  boudin noir aux pommes, planche de charcuterie, porridge, cookies, curry jaune…
- Presque tous les ingrédients courants du catalogue ont maintenant au moins une recette (fruits, légumes, fromages,
  viandes, poissons, pains, épicerie, surgelés). Il reste surtout des épices et des condiments, utilisés en facultatif.

## 0.8.0 — 27 septembre 2026

- **Ingrédients équivalents** : un ingrédient proche en stock remplace celui de la recette (pâtes pour des spaghetti,
  ail en poudre pour l'ail, fromage râpé pour de l'emmental, blancs de poulet pour des cuisses, crème fraîche pour
  de la crème liquide, oignon pour échalote…). La fiche indique « remplacé par … ».
- **Réalisables pour moins de personnes** : quand il ne manque que de la quantité, la recette est proposée pour le
  nombre de personnes possible (par exemple « pour 2 personnes, limité par les lardons »), dans les recettes et à l'accueil.
- **392 recettes** : 57 nouvelles recettes du quotidien avec peu d'ingrédients (œufs, pâtes, riz, lentilles, poulet,
  canard, tortillas…) dont 12 salades-repas ; les salades composées (riz, pâtes, lentilles, piémontaise, périgourdine)
  passent en plats.
- Blancs de poulet : on peut maintenant les compter à la pièce.

## 0.7.0 — 27 septembre 2026

- **Nouvelle page de présentation** : illustration, et un essai sans compte (touche des ingrédients, les recettes
  réalisables s'affichent aussitôt), les étapes illustrées et le catalogue en chiffres.
- **Nouvel accueil connecté** : une idée de recette selon le moment de la journée (« Une autre idée » pour changer),
  les recettes réalisables en cartes illustrées (filtre entrées / plats / desserts), celles où il ne manque presque rien
  avec « Ajouter à la liste », les favoris, et un ajout rapide d'ingrédients quand le garde-manger est presque vide.
- **Ingrédients exclus** (allergies, goûts) dans Paramètres : les recettes qui en contiennent sont masquées partout ;
  une recette ouverte depuis les favoris le signale.
- Légende des recettes réduite à l'essentiel ; la liste des ingrédients toujours disponibles passe en bas du garde-manger.
- Illustrations dessinées pour l'appli (aucune image externe), adaptées au mode sombre.

## 0.6.0 — 27 septembre 2026

- **Page d'accueil** : une présentation de Frigourmand avant la connexion, et un tableau de bord une fois connecté
  (garde-manger, recettes réalisables, presque prêtes, favoris, derniers ajouts). Le logo ramène à l'accueil.
- **Manque partiel ou total** : en orange quand tu en as mais pas assez (1 œuf sur 4), en rouge quand tu n'en as pas du tout.
- **Nouveau classement** : dans chaque groupe, une recette où il manque de la ciboulette passe avant une recette où il
  manque les œufs. L'importance d'un ingrédient dépend de son rôle (viande, poisson, œufs, ingrédient du titre),
  de sa part dans la recette, et du fait qu'il manque en partie ou en totalité.
- **335 recettes** (94 nouvelles, surtout des entrées et des desserts) et **692 ingrédients** (154 nouveaux, dont les
  aiguillettes de canard), avec de nombreux autres noms reconnus à la saisie.
- **Toutes les recettes relues** : temps total réaliste (repos et réfrigération compris), puissance du feu,
  températures, quantités et listes d'ingrédients corrigées.
- « Pâté » n'est plus confondu avec « pâtes ».
- Préparation du déménagement de la base : guide `docs/MIGRATION.md`, scripts de sauvegarde et de restauration,
  sauvegarde automatique chiffrée, mise en ligne automatique du futur site. L'appli garde les modifications en attente
  si le serveur change ou si la session expire.

## 0.5.0 — 27 septembre 2026

- **Connexion avec Google** (« Continuer avec Google ») sur les écrans de connexion et de création de compte.
- **Rester connecté sur cet ordinateur** : case cochée par défaut ; décochée, il faudra se reconnecter au prochain lancement.
- L’adresse e-mail de la dernière connexion est pré-remplie.
- L’écran de connexion garde le thème (clair ou sombre) choisi sur cet ordinateur.
- Paramètres : les sections sont rangées en deux colonnes sans trou (« Recettes » remonte sous « Mon compte »).

## 0.4.0 — 27 septembre 2026

- **Comptes obligatoires** : inscription avec confirmation par code reçu par e-mail, connexion, mot de passe oublié
  (code + nouveau mot de passe), changement de mot de passe et déconnexion dans Paramètres.
  La session reste ouverte d’un lancement à l’autre, et elle est chiffrée sur le disque.
- **Synchronisation** avec le serveur (Supabase) : garde-manger, liste de courses, recettes perso, favoris et réglages
  sont enregistrés sur le compte. L’appli fonctionne aussi sans Internet : les modifications sont gardées
  et envoyées au retour de la connexion. Les changements faits ailleurs arrivent au démarrage,
  au retour sur la fenêtre et toutes les 2 minutes. Indicateur d’état en haut à droite.
- Les données saisies avant la création du compte sont reprises par le premier compte ouvert.
- **Bandeau de mise à jour** en haut de la fenêtre quand une nouvelle version est prête.
- Garde-manger : les suggestions d’ingrédients ne recouvrent plus le formulaire.

## 0.3.0 — 27 septembre 2026

- **Pages plus compactes** : moins d’espace perdu, textes et lignes resserrés. Le garde-manger passe sur deux colonnes :
  le formulaire d’ajout à gauche (avec le nombre de recettes réalisables), les rangements à droite.
- **Liste de courses** : « Tout cocher / Tout décocher » et « Supprimer les articles cochés » (avec annulation).
- **Favoris depuis la liste des recettes** : bouton étoile à côté de « Ajouter à la liste », dans toutes les sections.
- **241 recettes** au lieu de 117 : coq au vin, blanquette, tarte Tatin, crème brûlée, fondue, raclette, aligot,
  osso buco, biryani, pho, bulgogi, mafé, rougail, cheesecake, brownies… et bien d’autres.
- **Trois types seulement** : Entrée, Plat, Dessert. Les soupes et les accompagnements sont désormais des plats.
- Exemples d’ingrédients plus courants dans les champs de saisie.

## 0.2.0 — 27 septembre 2026

- **Nouveau nom : Frigourmand** (anciennement Popote). Les données déjà saisies sont reprises automatiquement.
- **Base de données SQLite** à la place du fichier JSON, avec un schéma prêt pour un futur site web avec comptes.
  Reprise automatique des données de la 0.1.
- **Installeur Windows** avec raccourcis bureau et menu Démarrer, choix du dossier d'installation.
- **Mises à jour automatiques** depuis GitHub (dépôt `unyti/frigourmand`), état et bouton dans Paramètres.
- **Catalogue d'ingrédients** passé de 160 à environ 540 : fruits (melon, pastèque…), légumes, viandes, poissons,
  fromages, épicerie, sauces (tabasco, sriracha, worcestershire…), épices, surgelés, boulangerie. Nombreux alias.
- **Nouvelle recherche d'ingrédient** : 8 suggestions au maximum, triées par pertinence, navigation au clavier
  (flèches, Entrée, Échap), annoncée aux lecteurs d'écran ; option « Ajouter comme nouvel ingrédient ».
  Utilisée dans le garde-manger, la liste de courses (y compris après une quantité : « 500 g de tagli… ») et l'éditeur.
- **Favoris** : étoile sur chaque recette, filtre « Mes favoris », section Favoris dans « Mes recettes ».
- Import : aperçu du contenu du fichier avant remplacement.
- Une seule fenêtre Frigourmand à la fois.

## 0.1.0 — 27 septembre 2026

Première version.
