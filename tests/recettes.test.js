'use strict';

// Tests de bout en bout de la page Recettes, dans l'application Electron réelle.
// Lancement : npm test   (sous Linux sans écran : xvfb-run -a npm test)
const { test, describe, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { _electron: electron } = require('playwright');
const axe = require('axe-core');

const racine = path.join(__dirname, '..');

/** Lance l'appli avec un dossier de données jetable (la vraie base de l'utilisateur n'est jamais touchée). */
async function lancer(dossierDonnees) {
  const args = [path.join(racine, 'main.js')];
  if (process.platform === 'linux') args.unshift('--no-sandbox');
  return electron.launch({
    args,
    env: { ...process.env, FRIGOURMAND_DONNEES: dossierDonnees },
    timeout: 60000
  });
}

/** Ajoute un ingrédient au garde-manger par le formulaire, comme le ferait l'utilisateur. */
async function ajouterAuGardeManger(page, nom, quantite) {
  await page.evaluate(() => { location.hash = '#garde-manger'; });
  await page.waitForSelector('#gm-nom');
  await page.fill('#gm-nom', nom);
  await page.keyboard.press('Escape');
  if (quantite) await page.fill('#gm-qte', quantite);
  await page.click('#gm-bouton-ajouter');
  await page.waitForTimeout(250);
}

async function ouvrirRecettes(page) {
  await page.evaluate(() => { location.hash = '#recettes'; });
  await page.waitForSelector('#f-q');
  await page.waitForTimeout(150);
}

/** Textes des lignes de recettes affichées (une ligne par recette). */
function lignes(page) {
  return page.$$eval('table.tableau tbody tr', (trs) => trs.map((tr) => tr.querySelector('th, td').textContent.trim()));
}

describe('Page Recettes', () => {
  let app;
  let page;
  let dossier;
  const erreurs = [];

  before(async () => {
    dossier = fs.mkdtempSync(path.join(os.tmpdir(), 'frigourmand-test-'));
    app = await lancer(dossier);
    page = await app.firstWindow();
    page.on('pageerror', (e) => erreurs.push(e.message));
    await page.waitForSelector('#entete nav');
    await ajouterAuGardeManger(page, 'Œufs', '6');
    await ajouterAuGardeManger(page, 'Lait', '1 l');
    await ajouterAuGardeManger(page, 'Farine', '500 g');
    await ajouterAuGardeManger(page, 'Sucre', '250 g');
  });

  after(async () => {
    await app.close();
    fs.rmSync(dossier, { recursive: true, force: true });
  });

  test("s'ouvre avec le titre et les filtres, sans erreur", async () => {
    await ouvrirRecettes(page);
    assert.equal(await page.textContent('h1'), 'Recettes');
    assert.ok(await page.$('#f-cuisine'));
    assert.ok(await page.$('#f-type'));
    assert.deepEqual(erreurs, []);
  });

  test('propose des recettes d’après le garde-manger', async () => {
    await ouvrirRecettes(page);
    const texte = await page.textContent('#contenu');
    assert.match(texte, /recettes?/i);
    assert.ok((await lignes(page)).length > 0, 'au moins une recette est affichée');
  });

  test('la recherche par nom ne garde que les recettes correspondantes', async () => {
    await ouvrirRecettes(page);
    const avant = (await lignes(page)).length;
    await page.fill('#f-q', 'crêpe');
    await page.waitForTimeout(400);
    const apres = await lignes(page);
    assert.ok(apres.length > 0, 'des crêpes sont trouvées');
    assert.ok(apres.length < avant, 'la liste est réduite');
    for (const nom of apres) assert.match(nom, /crêpe/i, nom);
    await page.fill('#f-q', '');
    await page.waitForTimeout(400);
  });

  test('le filtre de temps réduit la liste aux recettes assez rapides', async () => {
    await ouvrirRecettes(page);
    const avant = (await lignes(page)).length;
    await page.selectOption('#f-temps', { index: 1 });
    await page.waitForTimeout(300);
    const apres = (await lignes(page)).length;
    assert.ok(apres <= avant, 'le filtre ne peut pas ajouter de recettes');
    await page.selectOption('#f-temps', { index: 0 });
    await page.waitForTimeout(300);
  });

  test('une recette se met en favori et le reste après rechargement', async () => {
    await ouvrirRecettes(page);
    const bouton = await page.$('[data-action="favori"]');
    assert.ok(bouton, 'un bouton favori est présent');
    const id = await bouton.getAttribute('data-id');
    assert.equal(await bouton.getAttribute('aria-pressed'), 'false', 'pas encore en favori');
    await bouton.click();
    await page.waitForTimeout(250);
    assert.equal(await page.getAttribute(`[data-action="favori"][data-id="${id}"]`, 'aria-pressed'), 'true');
    await page.reload();
    await page.waitForSelector('#f-q');
    await page.waitForTimeout(200);
    assert.equal(await page.getAttribute(`[data-action="favori"][data-id="${id}"]`, 'aria-pressed'), 'true', 'toujours en favori après rechargement');
    // Nettoyage : on retire le favori pour ne pas influencer les tests suivants.
    await page.click(`[data-action="favori"][data-id="${id}"]`);
    await page.waitForTimeout(200);
  });

  test('les données du garde-manger sont conservées après redémarrage', async () => {
    await app.close();
    app = await lancer(dossier);
    page = await app.firstWindow();
    page.on('pageerror', (e) => erreurs.push(e.message));
    await page.waitForSelector('#entete nav');
    await page.evaluate(() => { location.hash = '#garde-manger'; });
    await page.waitForTimeout(300);
    const texte = await page.textContent('#contenu');
    assert.ok(/Œufs/.test(texte) && /Lait/.test(texte), 'les ingrédients ajoutés sont toujours là');
  });

  test('la fiche d’une recette s’ouvre depuis la liste', async () => {
    await ouvrirRecettes(page);
    const lien = await page.$('table.tableau tbody th a');
    assert.ok(lien, 'une recette cliquable est présente');
    const nom = (await lien.textContent()).trim();
    await lien.click();
    await page.waitForTimeout(250);
    assert.match(await page.textContent('#contenu h1'), new RegExp(nom.slice(0, 12).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    assert.deepEqual(erreurs, []);
  });

  test('chaque page s’ouvre sans erreur', async () => {
    for (const route of ['accueil', 'garde-manger', 'recettes', 'courses', 'mes-recettes', 'parametres']) {
      await page.evaluate((h) => { location.hash = h; }, '#' + route);
      await page.waitForTimeout(250);
      assert.ok(await page.$('#contenu h1'), 'titre présent sur ' + route);
    }
    assert.deepEqual(erreurs, []);
  });

  test('accessibilité : aucune violation grave (WCAG 2 A et AA)', async () => {
    await ouvrirRecettes(page);
    // L'évaluation Playwright n'est pas soumise à la politique de sécurité de la page (contrairement à une balise <script>).
    await page.evaluate(axe.source);
    const resultat = await page.evaluate(async () => {
      const r = await window.axe.run(document.querySelector('#contenu'), { runOnly: ['wcag2a', 'wcag2aa'] });
      return r.violations.map((v) => ({ id: v.id, impact: v.impact, aide: v.help, noeuds: v.nodes.length }));
    });
    const graves = resultat.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    assert.deepEqual(graves, [], 'violations graves : ' + JSON.stringify(graves));
  });

  test('accessibilité en thème sombre : aucune violation grave sur la page Recettes', async () => {
    await page.evaluate(async () => {
      await window.frigourmandBureau.definirTheme('sombre');
    });
    await page.waitForTimeout(200);
    await ouvrirRecettes(page);
    await page.evaluate(axe.source);
    const resultat = await page.evaluate(async () => {
      const r = await window.axe.run(document.querySelector('#contenu'), { runOnly: ['wcag2a', 'wcag2aa'] });
      return r.violations.map((v) => ({ id: v.id, impact: v.impact, aide: v.help, noeuds: v.nodes.length }));
    });
    const graves = resultat.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    assert.deepEqual(graves, [], 'violations graves en sombre : ' + JSON.stringify(graves));
    await page.evaluate(async () => {
      await window.frigourmandBureau.definirTheme('systeme');
    });
  });

  test('aucune erreur JavaScript pendant le parcours', async () => {
    assert.deepEqual(erreurs, []);
  });
});
