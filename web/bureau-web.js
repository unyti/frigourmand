/* Pont de la version web et Android : même interface que preload.js (Electron).
   Les données restent dans le stockage local de l'appareil (localStorage de la WebView).
   Ce fichier n'est chargé que par scripts/web.js ; dans Electron, window.frigourmandBureau existe déjà. */
(function () {
  'use strict';

  if (window.frigourmandBureau) return;
  const D = window.FRIGOURMAND_DONNEES;
  const N = window.FRIGOURMAND_NATIF || { natif: false };
  if (!D) return;

  const CLE = 'frigourmand-donnees-v1';
  const UTILISATEUR = 'local';
  const CATALOGUE_INGREDIENTS = new Set(D.INGREDIENTS.map((i) => i.id));
  const CATALOGUE_RECETTES = new Set(D.RECETTES.map((r) => r.id));
  const VIDE = () => ({ gardeManger: {}, courses: {}, favoris: {}, reglages: {}, ingredientsPerso: {}, recettesPerso: {} });
  const maintenant = () => new Date().toISOString();
  const copie = (v) => JSON.parse(JSON.stringify(v));
  const trier = (objet, cle) => Object.values(objet).sort((a, b) => (a[cle] > b[cle] ? 1 : a[cle] < b[cle] ? -1 : 0));

  /* ─── Stockage ─── */

  function lire() {
    try {
      const s = JSON.parse(localStorage.getItem(CLE) || 'null');
      if (s && typeof s === 'object') return Object.assign(VIDE(), s);
    } catch (_) { /* stockage illisible : on repart de zéro */ }
    return VIDE();
  }

  let etat = lire();

  function valider(brouillon) {
    const ancien = etat;
    etat = brouillon;
    try {
      localStorage.setItem(CLE, JSON.stringify(etat));
    } catch (e) {
      etat = ancien;
      console.error(e);
      throw new Error('Impossible d’enregistrer sur cet appareil (stockage plein ou indisponible).');
    }
  }

  /* ─── Mise en forme (comme main/base.js) ─── */

  function versIngredient(v) {
    const i = { id: v.id, nom: v.nom, rangement: v.rangement, rayon: v.rayon, unite: v.unite || '' };
    if (v.piece && v.piece[0]) i.piece = [v.piece[0], v.piece[1] || v.piece[0]];
    if (v.pieceG != null) i.pieceG = v.pieceG;
    if (v.entier) i.entier = 1;
    if (v.basique) i.basique = 1;
    if (v.alias && v.alias.length) i.alias = v.alias;
    return i;
  }

  // Format des ingrédients d'une recette : [id, quantité, unité?, 'opt'?]
  function sortieIngredients(liste) {
    return (liste || []).map(([id, q, u, opt]) => {
      const t = [id, q == null ? null : q];
      if (u != null || opt) t.push(u == null ? undefined : u);
      if (opt) t.push('opt');
      return t;
    });
  }

  function sortieRecette(r, source) {
    return {
      id: r.id,
      nom: r.nom,
      cuisine: r.cuisine,
      type: r.type,
      minutes: r.minutes,
      difficulte: r.difficulte,
      personnes: r.personnes,
      etapes: r.etapes || [],
      source,
      ingredients: sortieIngredients(r.ingredients)
    };
  }

  function charger() {
    const reglages = Object.keys(etat.reglages).length ? copie(etat.reglages) : null;
    return {
      catalogue: {
        equivalences: D.EQUIVALENCES,
        ingredients: D.INGREDIENTS.map(versIngredient),
        rangements: D.RANGEMENTS,
        rayons: D.RAYONS,
        recettes: D.RECETTES.map((r) => sortieRecette(r, 'catalogue'))
      },
      ingredientsPerso: trier(etat.ingredientsPerso, 'nom').map(versIngredient),
      recettesPerso: trier(etat.recettesPerso, 'nom').map((r) => sortieRecette(r, 'perso')),
      gardeManger: trier(etat.gardeManger, 'modifie').map((g) => ({ id: g.id, qte: g.qte, unite: g.unite, rangement: g.rangement })),
      courses: trier(etat.courses, 'position').map((c) => ({ cle: c.cle, id: c.id, nom: c.nom, qte: c.qte, unite: c.unite, sources: c.sources, coche: !!c.coche })),
      favoris: trier(etat.favoris, 'ajoute').map((f) => f.id),
      reglages
    };
  }

  /* ─── Écritures : même logique que Base.appliquer (tout ou rien) ─── */

  function appliquerOps(s, ops) {
    const t = maintenant();
    for (const op of ops) {
      const v = op.val || {};
      const cle = op.cle;
      switch (op.col + ':' + op.type) {
        case 'gardeManger:put':
          s.gardeManger[cle] = { id: cle, qte: v.qte ?? null, unite: v.unite || '', rangement: v.rangement ?? null, modifie: t };
          break;
        case 'gardeManger:del': delete s.gardeManger[cle]; break;
        case 'courses:put':
          s.courses[cle] = { cle, position: v.position || 0, id: v.id ?? null, nom: v.nom ?? null, qte: v.qte ?? null, unite: v.unite || '', sources: v.sources || [], coche: v.coche ? 1 : 0 };
          break;
        case 'courses:del': delete s.courses[cle]; break;
        case 'ingredientsPerso:put': {
          if (CATALOGUE_INGREDIENTS.has(cle)) break; // un ingrédient commun ne se modifie pas
          if (!v.nom) throw new Error('Ingrédient sans nom : ' + cle);
          s.ingredientsPerso[cle] = {
            id: cle, nom: v.nom, rangement: v.rangement || 'placard', rayon: v.rayon || 'div', unite: v.unite || '',
            piece: v.piece ? [v.piece[0], v.piece[1] || v.piece[0]] : undefined,
            pieceG: v.pieceG ?? undefined, entier: v.entier ? 1 : 0, alias: v.alias || []
          };
          break;
        }
        case 'ingredientsPerso:del': delete s.ingredientsPerso[cle]; break;
        case 'recettesPerso:put':
          if (CATALOGUE_RECETTES.has(cle)) throw new Error('Recette non modifiable : ' + cle);
          s.recettesPerso[cle] = {
            id: cle, nom: v.nom, cuisine: v.cuisine, type: v.type, minutes: v.minutes, difficulte: v.difficulte,
            personnes: v.personnes, etapes: v.etapes || [], ingredients: v.ingredients || []
          };
          break;
        case 'recettesPerso:del': delete s.recettesPerso[cle]; break;
        case 'favoris:put': if (!s.favoris[cle]) s.favoris[cle] = { id: cle, ajoute: t }; break;
        case 'favoris:del': delete s.favoris[cle]; break;
        case 'reglages:put': s.reglages[cle] = op.val; break;
        default: throw new Error('Opération inconnue : ' + op.col + ':' + op.type);
      }
    }
    return s;
  }

  function appliquer(ops) {
    valider(appliquerOps(copie(etat), ops));
    return true;
  }

  // Données personnelles vidées (garde-manger, courses, favoris, réglages, recettes et ingrédients perso).
  function videDonneesPersonnelles() {
    return Object.assign(copie(etat), { gardeManger: {}, courses: {}, favoris: {}, reglages: {}, ingredientsPerso: {}, recettesPerso: {} });
  }

  /* ─── Export et import ─── */

  function opsDepuisSauvegarde(d) {
    const ops = [];
    const tab = (x) => (Array.isArray(x) ? x : []);
    for (const i of tab(d.ingredientsPerso)) if (i && i.id && i.nom) ops.push({ col: 'ingredientsPerso', type: 'put', cle: i.id, val: i });
    for (const x of tab(d.gardeManger)) if (x && x.id) ops.push({ col: 'gardeManger', type: 'put', cle: x.id, val: x });
    tab(d.courses).forEach((c, position) => { if (c && c.cle) ops.push({ col: 'courses', type: 'put', cle: c.cle, val: Object.assign({}, c, { position }) }); });
    for (const r of tab(d.recettesPerso)) if (r && r.id && r.nom && Array.isArray(r.ingredients)) ops.push({ col: 'recettesPerso', type: 'put', cle: r.id, val: r });
    for (const id of tab(d.favoris)) if (typeof id === 'string') ops.push({ col: 'favoris', type: 'put', cle: id });
    for (const [cle, val] of Object.entries(d.reglages || {})) ops.push({ col: 'reglages', type: 'put', cle, val });
    return ops;
  }

  const importsEnAttente = new Map();

  function choisirFichier() {
    return new Promise((resolve) => {
      const champ = document.createElement('input');
      champ.type = 'file';
      champ.accept = '.json,application/json';
      champ.onchange = () => {
        const f = champ.files && champ.files[0];
        if (!f) return resolve(null);
        f.text().then(resolve, () => resolve(null));
      };
      champ.click();
    });
  }

  async function importer() {
    const texte = await choisirFichier();
    if (texte == null) return null;
    let d;
    try {
      d = JSON.parse(texte);
    } catch (_) {
      return { erreur: 'Ce fichier n’est pas une sauvegarde Frigourmand lisible.' };
    }
    if (!d || typeof d !== 'object' || (!d.gardeManger && !d.reglages)) {
      return { erreur: 'Ce fichier n’est pas une sauvegarde Frigourmand.' };
    }
    const jeton = Math.random().toString(36).slice(2);
    importsEnAttente.set(jeton, d);
    return {
      apercu: { gardeManger: (d.gardeManger || []).length, recettes: (d.recettesPerso || []).length, courses: (d.courses || []).length },
      jeton
    };
  }

  async function confirmerImport(jeton) {
    const d = importsEnAttente.get(jeton);
    importsEnAttente.delete(jeton);
    if (!d) return null;
    const brouillon = appliquerOps(videDonneesPersonnelles(), opsDepuisSauvegarde(d));
    valider(brouillon);
    return charger();
  }

  async function exporter() {
    const d = charger();
    const contenu = {
      application: 'Frigourmand',
      format: 2,
      exporte_le: maintenant(),
      gardeManger: d.gardeManger,
      ingredientsPerso: d.ingredientsPerso,
      courses: d.courses,
      recettesPerso: d.recettesPerso,
      favoris: d.favoris,
      reglages: d.reglages || {}
    };
    const nom = 'frigourmand-' + new Date().toISOString().slice(0, 10) + '.json';
    const texte = JSON.stringify(contenu, null, 2);
    if (N.natif) {
      // Sur Android : fichier temporaire puis feuille de partage (Drive, mail, Fichiers…).
      const fichier = await N.Filesystem.writeFile({ path: nom, data: texte, directory: N.Directory.Cache, encoding: N.Encoding.UTF8 });
      await N.Share.share({ title: 'Sauvegarde Frigourmand', files: [fichier.uri], dialogTitle: 'Enregistrer la sauvegarde' });
      return true;
    }
    const url = URL.createObjectURL(new Blob([texte], { type: 'application/json' }));
    const lien = document.createElement('a');
    lien.href = url;
    lien.download = nom;
    document.body.appendChild(lien);
    lien.click();
    lien.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return true;
  }

  /* ─── Interface identique à preload.js ─── */

  const pasDeComptes = async () => { throw new Error('Les comptes ne sont pas disponibles dans cette version.'); };
  const rien = () => {};

  window.frigourmandBureau = {
    charger: async () => charger(),
    catalogue: async () => charger().catalogue,
    appliquer: async (ops) => appliquer(ops),
    exporter,
    importer,
    confirmerImport,
    toutEffacer: async () => { valider(videDonneesPersonnelles()); return charger(); },
    definirTheme: rien,
    infos: async () => ({
      version: D.version,
      donnees: 'stockage de cet appareil',
      installee: true,
      comptes: false,
      nbRecettes: D.RECETTES.length,
      nbIngredients: D.INGREDIENTS.length
    }),
    // Les mises à jour passent par la boutique (Google Play) ou le navigateur : rien à gérer ici.
    majEtat: async () => ({ etat: 'store' }),
    majVerifier: async () => ({ etat: 'store' }),
    majInstaller: async () => false,
    surMaj: rien,
    compte: {
      etat: async () => ({ utilisateur: null, horsLigne: false }),
      inscrire: pasDeComptes,
      confirmer: pasDeComptes,
      renvoyerCode: pasDeComptes,
      connecter: pasDeComptes,
      google: pasDeComptes,
      annulerGoogle: async () => true,
      demanderReinitialisation: pasDeComptes,
      reinitialiser: pasDeComptes,
      changerMotDePasse: pasDeComptes,
      ouvrir: pasDeComptes,
      ouvrirLocal: async () => ({ utilisateur: UTILISATEUR, donnees: charger(), synchro: { etat: 'local', enAttente: 0 } }),
      deconnecter: async () => true
    },
    synchroniser: async () => ({ etat: 'local' }),
    surSynchro: rien,
    surDonneesDistantes: rien
  };
})();
