# Spreadsheet GD

Site statique (HTML / CSS / JS) avec mes extreme demons, mes stats et mon matériel.

## Mettre à jour
Tout se passe dans **`data.js`** : ajoute un demon, un lien vidéo, un niveau en cours… puis enregistre.
Les autres fichiers (`index.html`, `style.css`, `app.js`) n'ont pas besoin d'être touchés.

## Mettre en ligne avec GitHub Pages
1. Crée un dépôt sur github.com (par ex. `gd-spreadsheet`), en public.
2. Clique sur **Add file → Upload files** et glisse les 4 fichiers : `index.html`, `style.css`, `app.js`, `data.js`.
3. Va dans **Settings → Pages**, choisis **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**.
4. Après 1 ou 2 minutes, ton site est en ligne sur `https://<ton-pseudo>.github.io/gd-spreadsheet/`.

Pour mettre à jour : modifie `data.js` directement sur GitHub (icône crayon) ou ré-uploade-le.
