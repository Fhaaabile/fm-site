# fm-site

Site de Fabien Michaud ([fabienmichaud.com](https://fabienmichaud.com)) : Next.js 16 (App Router), composants du design system privé `@fhaaabile/fm-design-system`, contenus dans Sanity, hébergé sur Vercel.

Le plan, le ton et les textes viennent du doc « Site de production : architecture, positionnement et rédaction ». Le design system (composants, tokens, décisions) vit dans le repo `fm-design-system`.

## Branches

| Branche | Rôle | Adresse |
| --- | --- | --- |
| `main` | Production | fabienmichaud.com (au lancement) |
| `staging` | Recette, protégée par Vercel Authentication | staging.fabienmichaud.com |
| `feat/…`, `fix/…` | Une PR chacune, vers `staging` | Aperçu Vercel par PR |

Une fois `staging` validé, une PR `staging` → `main` met en production.

## Démarrer en local

1. Un jeton GitHub (classic, droit `read:packages`) dans la variable `NPM_TOKEN` de votre shell (`export NPM_TOKEN=…` dans `~/.zshrc`). Le `.npmrc` du repo le lit pour installer le design system ; il n'est jamais écrit dans le repo.
2. `cp .env.example .env.local`, puis remplir `SANITY_API_READ_TOKEN` si besoin.
3. `npm install`, puis `npm run dev` : http://localhost:3000.

## Variables d'environnement (Vercel)

| Nom | Valeur | Secret |
| --- | --- | --- |
| `NPM_TOKEN` | Jeton GitHub `read:packages` | Oui |
| `SANITY_API_READ_TOKEN` | Jeton Sanity, droit Viewer : brouillons et aperçu en direct | Oui |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | `91cstvku` (valeur par défaut dans le code) | Non |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` (valeur par défaut dans le code) | Non |
| `NEXT_PUBLIC_SITE_URL` | Adresse publique du site, par environnement | Non |
| `RESEND_API_KEY` | Clé API Resend (droit « Sending access ») : envoi du formulaire de contact | Oui |
| `CONTACT_TO` | Adresse qui reçoit les messages du formulaire. Tant que le domaine n'est pas vérifié dans Resend : l'adresse du compte Resend | Non |
| `CONTACT_FROM` | Facultatif. Expéditeur une fois le domaine vérifié, par exemple `Site Fabien Michaud <contact@fabienmichaud.com>` ; par défaut, l'adresse d'essai de Resend | Non |

Formulaire de contact : sans `RESEND_API_KEY` et `CONTACT_TO`, il ouvre la messagerie du visiteur avec un e-mail prérempli. Avec les deux, le site envoie le message lui-même (`/api/contact`), le visiteur reste sur la page. Une variable ajoutée dans Vercel ne prend effet qu'au déploiement suivant.

Les pages hors production ne sont pas indexées (`robots: noindex` tant que `VERCEL_ENV` n'est pas `production`).

## Commandes

```bash
npm run dev        # serveur local
npm run typecheck  # types
npm run build      # build de production
npm run typegen    # types des requêtes Sanity
npm run seed       # import de départ dans Sanity (voir plus bas)
```

## Studio Sanity (`/studio`)

Le contenu du site s'édite dans le studio Sanity, servi par le site lui-même à l'adresse `/studio` (en local : http://localhost:3000/studio ; sur staging : https://staging.fabienmichaud.com/studio). Il se déploie avec le site, à chaque PR. Il ne charge rien du site (ni styles, ni en-tête) et n'est jamais indexé.

- **Accès** : une connexion Sanity (compte du projet `91cstvku`). Avant le lancement, `/studio` est aussi derrière la protection Vercel du staging.
- **Une fois, dans Sanity** : sur https://www.sanity.io/manage → projet → API → CORS origins, ajouter avec « Allow credentials » coché, et seulement ces trois adresses : `http://localhost:3000`, `https://staging.fabienmichaud.com`, `https://fabienmichaud.com`. Sans cela, le studio affiche « Couldn't reach the Sanity servers ». L'avertissement de Sanity est normal : toute page servie par une de ces adresses peut agir en ton nom quand tu es connecté au studio. D'où deux règles : jamais de joker (`https://*.vercel.app` ouvrirait l'accès à n'importe quel site hébergé chez Vercel), et pas d'aperçus Vercel dans la liste (le studio s'essaie sur staging ou en local). Ces mêmes origines servent aussi la mise à jour en direct des pages : sur un aperçu Vercel, les pages restent justes mais ne se mettent pas à jour toutes seules.
- **Où vit le modèle** : `sanity.config.ts` (racine) et `src/sanity/` (types de documents, structure de la barre latérale, listes fermées reprises du design system, requêtes GROQ dans `queries.ts`). Chaque champ correspond à une prop d'un composant du design system ; les icônes proposées et le monogramme viennent du point d'entrée léger du paquet (`@fhaaabile/fm-design-system/data`).
- **Types des requêtes** : `npm run typegen` extrait le modèle (`src/sanity/schema.json`) et régénère `src/sanity/sanity.types.ts`. À relancer après chaque changement du modèle ou d'une requête.

### Pages lues dans Sanity

Chaque page est un gabarit du design system rempli par Sanity (D-127) : le site affiche exactement les pages du Storybook, avec son propre contenu. Toutes les pages sont branchées : accueil (`HomeTemplate`), Projets (`ProjectsTemplate`), études de cas (`ProjectTemplate`), Services (`ServicesTemplate`), À propos (`AboutTemplate`), Lab (`LabTemplate`) et Contact (`ContactTemplate`). Les quatre dernières ont chacune un document unique dans le studio (« Page Services », « Page À propos », « Page Lab », « Page Contact ») ; le Lab liste aussi les expériences, et Contact les questions fréquentes. Dans les titres, un mot entre astérisques (`*clairs.*`) passe en italique d'accent. Le formulaire de contact envoie le brief par Resend (voir Variables d'environnement). Une section laissée vide dans le studio ne s'affiche pas.

- **Où se remplit quoi** :
  - **Réglages du site** : nom, disponibilité, contact, réseaux, rendez-vous, logos clients, en-tête et appel de la page Projets, pied de page.
  - **Accueil** : chaque section, dans l'ordre de la page (héros, phrase d'intro, services, offres, projets, mur d'images, compétences, Lab, convictions, À propos, témoignages, assistant, appel de fin, autocollants).
  - **Projets, Services, Lab, Témoignages, Catégories** : les collections. Les méga menus de l'en-tête se remplissent seuls avec les services (« En une ligne », « Picto du menu »), les offres, les projets choisis (« En une ligne ») et le Lab.
- **Publication** : une page publiée se met à jour dès qu'un document change (Live Content API), sans reconstruire le site ; en filet de sécurité, chaque page se reconstruit au plus tard toutes les 5 minutes.
- **Aperçu en direct** : outil « Aperçu » du studio. La page du site s'affiche à côté du formulaire, en mode brouillon ; un clic sur un texte ouvre son champ. Il demande le jeton `SANITY_API_READ_TOKEN` (droit Viewer) dans Vercel : sans lui, le site ne montre que le contenu publié. Quitter le mode brouillon hors du studio : `/api/draft-mode/disable`.

### Contenu de départ

`sanity/seed/` contient un import de départ : le contenu d'exemple des pages du design system (réglages, accueil complet, six projets dont une étude de cas complète, services, témoignages, Lab), avec des visuels abstraits. Il se remplace au fil de l'eau dans le studio.

```bash
npx sanity login   # une fois, avec ton compte Sanity
npm run seed       # régénère sanity/seed, l'emballe et l'importe ; un document qui existe déjà n'est pas touché
```

Sans installer le site (pas de jeton GitHub) : depuis le dossier `sanity`, `tar -czf seed.tar.gz seed` puis `npx sanity@latest datasets import seed.tar.gz --project 91cstvku --dataset production --missing`. L'outil Sanity n'accepte pas un dossier : il faut l'archive.

Le contenu est écrit dans `scripts/seed/build-seed.mjs`. Les réseaux, les logos clients, le portrait et le lien de rendez-vous ne sont pas dans l'import : à saisir avec les vrais.

## Mettre à jour le design system

Une nouvelle version du paquet sort quand la PR « Version du paquet » est fusionnée dans `fm-design-system`. Côté site : `npm install @fhaaabile/fm-design-system@latest` dans une PR, vérifiée sur son aperçu Vercel.
