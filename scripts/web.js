// Construit la version web et Android dans www/ : mêmes écrans que le bureau, données intégrées,
// pont de stockage local (web/bureau-web.js) à la place d'Electron.
// Usage : npm run web
'use strict';

const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

const racine = path.join(__dirname, '..');
const sortie = path.join(racine, 'www');

fs.rmSync(sortie, { recursive: true, force: true });
fs.cpSync(path.join(racine, 'src'), sortie, { recursive: true });

esbuild.buildSync({
  entryPoints: [path.join(racine, 'web', 'entree.js')],
  bundle: true,
  format: 'iife',
  minify: true,
  target: ['es2020'],
  outfile: path.join(sortie, 'donnees-web.js'),
  logLevel: 'warning'
});

fs.copyFileSync(path.join(racine, 'web', 'bureau-web.js'), path.join(sortie, 'bureau-web.js'));

// Les deux scripts doivent être chargés avant l'appli (app.js lit window.frigourmandBureau au démarrage).
const indexPath = path.join(sortie, 'index.html');
const html = fs.readFileSync(indexPath, 'utf8');
const avant = '<script src="app.js"></script>';
if (!html.includes(avant)) throw new Error('Balise app.js introuvable dans index.html');
fs.writeFileSync(indexPath, html.replace(avant, '<script src="donnees-web.js"></script>\n  <script src="bureau-web.js"></script>\n  ' + avant));

console.log('Version web construite dans ' + sortie);
