# Portfolio – Ahmed Sahtout

Page statique (HTML, CSS, JavaScript) sans bibliothèque, sans cookie, sans service externe. Bilingue FR/EN, style « centre de supervision » (SOC).

## Mettre en ligne sur GitHub Pages

1. Créez un dépôt public sur GitHub (par exemple `portfolio`, ou `<votre-pseudo>.github.io` pour une adresse sans sous-dossier).
2. Déposez tout le contenu de ce dossier à la racine du dépôt (bouton **Add file → Upload files**), y compris les dossiers `assets` et `cv`.
3. Dans **Settings → Pages**, choisissez **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**.
4. Au bout d'une minute, le site est disponible sur `https://<votre-pseudo>.github.io/<nom-du-dépôt>/`.

Pour un domaine personnalisé : **Settings → Pages → Custom domain**, puis l'enregistrement DNS indiqué par GitHub.

## Tester en local

Ouvrez un terminal dans ce dossier et lancez `python3 -m http.server 8000`, puis allez sur `http://localhost:8000`. Ne double-cliquez pas sur `index.html` : le navigateur bloque alors les polices.

## Ce qu'il contient

- **Globe 3D** (canvas, `assets/app.js`, données dans `assets/land.js`) : orientable à la souris, attaques fictives (arcs ambre) interceptées vers le Luxembourg (anneaux cyan).
- **Du signal au rapport** : les six étapes d'un incident, avec journal d'événements fictif. Lecture automatique, pausable.
- **Graphe de compétences** : cliquer une compétence liste les projets concernés.
- **Cartes projets 3D** avec fenêtre de détail, parcours dépliable, certifications.
- Respect de `prefers-reduced-motion` : globe fixe, pas de lecture automatique.

## Modifier le contenu

Tout le contenu (textes FR/EN, expériences, compétences, projets, étapes, journal, certifications) est regroupé en haut de `assets/app.js`.

- Nouvelle certification : une ligne dans `CERTS`.
- Nouveau projet : un objet dans `PROJECTS` ; ses `tags` renvoient aux identifiants de `SKILLS`.
- Changer le hub du globe : `HUB` (latitude, longitude) et le libellé `hub` dans `UI`.
- Couleurs : variables CSS en haut de `assets/style.css` (cyan = défense, ambre = menace).
- CV : remplacer les PDF du dossier `cv/` en gardant les mêmes noms.

## Avant de publier

- Les CV de `cv/` sont des versions publiques (pas d'âge, pas de détail chiffré d'incident, pas de noms d'outils propres à l'employeur). Ne mettez pas en ligne une version personnalisée pour une offre.
- Relisez `assets/app.js` pour vérifier que rien ne dépasse ce que votre employeur autorise à rendre public.
- Avec une adresse définitive, ajoutez `<link rel="canonical" href="...">` dans `index.html` et passez `og:image` en URL absolue pour de meilleurs aperçus LinkedIn.

## Licences

- Polices : Chakra Petch et IBM Plex (SIL Open Font License 1.1), hébergées dans `assets/fonts/` avec leurs licences.
- Contours des continents : Natural Earth (domaine public), via le paquet `world-atlas`.
