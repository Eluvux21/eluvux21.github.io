# Site personnel d’Erwan Lepron

Site statique en français, construit avec Vue 3, TypeScript, Vite, Tailwind CSS
et Vue Router. Il présente le parcours d’Erwan autour du développement
informatique et du football.

## Lancer le projet

```bash
npm install
npm run dev
```

## Vérifier et construire

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```

La commande `npm run preview` permet de vérifier localement la version de
production générée dans `dist/`.

## Modifier le contenu

Les informations du profil, les formations, les expériences, le football,
les projets et les compétences sont regroupés dans `src/content/`.

Les logos et la photo d’équipe de la Donosti Cup proviennent de `assets/` et
sont référencés depuis les fichiers de contenu.

## Déploiement

Le workflow GitHub Actions `.github/workflows/deploy.yml` exécute les tests,
construit le site et le déploie sur GitHub Pages à chaque mise à jour de la
branche `main`. La page `public/404.html` conserve les routes Vue Router lors
d’un accès direct ou d’un rechargement sur GitHub Pages.

Le CV PDF déposé à la racine n’est pas encore publié sur le site : ses dates de
recherche de stage sont contradictoires. Le bouton de téléchargement reste
remplacé par un lien de contact jusqu’à la mise à jour du document.
