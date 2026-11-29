/* Point d'entrée de la version web et Android (fichier regroupé dans www/donnees-web.js par scripts/web.js).
   Il rassemble le catalogue (données communes) et les outils natifs utilisés par bureau-web.js. */
'use strict';

import { Capacitor } from '@capacitor/core';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

const { INGREDIENTS, RANGEMENTS, RAYONS } = require('../donnees/ingredients');
const RECETTES = require('../donnees/recettes');
const { construire } = require('../donnees/equivalences');
const pkg = require('../package.json');

window.FRIGOURMAND_DONNEES = {
  version: pkg.version,
  INGREDIENTS,
  RANGEMENTS,
  RAYONS,
  RECETTES,
  EQUIVALENCES: construire(new Set(INGREDIENTS.map((i) => i.id)))
};

window.FRIGOURMAND_NATIF = {
  natif: Capacitor.isNativePlatform(),
  Filesystem,
  Directory,
  Encoding,
  Share
};
