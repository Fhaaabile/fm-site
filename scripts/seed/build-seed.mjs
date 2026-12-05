// Import de départ du dataset Sanity : le contenu d'exemple des pages du design system (textes du site Framer, projets
// fictifs, visuels abstraits), pour que le studio ne soit pas vide et que les pages se voient tout de suite.
// À remplacer au fil de l'eau par le vrai contenu, dans le studio.
//
//   node scripts/seed/build-seed.mjs        → écrit sanity/seed/data.ndjson (les images sont dans sanity/seed/images)
//   npm run seed                            → importe le dossier dans le dataset (voir README)
import { writeFileSync } from 'node:fs';

const fr = (text) => ({ _type: 'localeString', fr: text });
const frText = (text) => ({ _type: 'localeText', fr: text });
const head = (label, title, description) => ({ _type: 'object', label: fr(label), title: fr(title), ...(description ? { description: frText(description) } : {}) });
let keyCount = 0;
const key = () => `k${(keyCount++).toString(36).padStart(4, '0')}`;
const keyed = (items) => items.map((item) => ({ _key: key(), ...item }));
const ref = (id) => ({ _type: 'reference', _ref: id, _key: key() });
const image = (name, alt = '') => ({ _type: 'figure', _sanityAsset: `image@file://./images/${name}.svg`, ...(alt ? { alt: fr(alt) } : {}) });

/** Texte riche : un paragraphe par chaîne ; « ## » en tête fait un intertitre. */
const blocks = (...paragraphs) => ({
  _type: 'localeBlocks',
  fr: paragraphs.map((p) => {
    const h3 = p.startsWith('## ');
    return { _type: 'block', _key: key(), style: h3 ? 'h3' : 'normal', markDefs: [], children: [{ _type: 'span', _key: key(), text: h3 ? p.slice(3) : p, marks: [] }] };
  }),
});

const media = (name, ratio = '16 / 9', extra = {}) => ({ _type: 'projectMedia', _key: key(), kind: 'image', image: image(name), ratio, framed: false, scrollZoom: false, ...extra });

// ---------- Catégories ----------
const CATEGORIES = [
  ['brand', 'Brand', null, 'type'],
  ['design-system', 'Design system', null, 'discipline'],
  ['motion', 'Motion', null, 'discipline'],
  ['illustration', 'Illustration', null, 'discipline'],
  ['recherche', 'Recherche', null, 'discipline'],
  ['application-mobile', 'Application mobile', null, 'type'],
  ['web', 'Web', null, 'type'],
  ['fintech', 'Fintech', 'accent', 'sector'],
  ['sante', 'Santé', 'tertiary', 'sector'],
  ['bien-etre', 'Bien-être', 'secondary', 'sector'],
  ['e-commerce', 'E-commerce', 'tertiary', 'sector'],
  ['productivite', 'Productivité', 'secondary', 'sector'],
  ['medias', 'Médias', 'secondary', 'sector'],
].map(([slug, title, swatch, family], i) => ({
  _id: `category-${slug}`,
  _type: 'category',
  title: fr(title),
  slug: { _type: 'slug', current: slug },
  ...(swatch ? { swatch } : {}),
  family,
  order: i + 1,
}));
const cat = (...slugs) => slugs.map((s) => ref(`category-${s}`));

// ---------- Témoignages ----------
const TESTIMONIALS = [
  ['nimbus', 'Fabien a transformé un parcours que personne ne comprenait en trois écrans évidents. Les appels au support ont fondu.', 'Claire Martin', 'Directrice produit', 'Nimbus'],
  ['arc', 'Il pose les bonnes questions avant de dessiner. On a gagné des semaines de développement.', 'Thomas Leroy', 'CTO', 'Arc Health'],
  ['cobalt', 'Notre design system est enfin utilisé par toute l’équipe, designers et développeurs. Et il tient.', 'Inès Haddad', 'Lead design', 'Cobalt'],
  ['loop', 'Un regard exigeant, une vraie écoute, et des détails soignés jusque dans les états d’erreur.', 'Julien Morel', 'Fondateur', 'Loop'],
].map(([id, quote, name, role, company], i) => ({ _id: `testimonial-${id}`, _type: 'testimonial', quote: frText(quote), name, role: fr(role), company, order: i + 1 }));

// ---------- Projets ----------
const SUMMARIES = { nimbus: 'Une application bancaire qui rassure.', 'arc-health': 'Le portail patient, enfin lisible.', loop: 'Suivre ses habitudes sans culpabiliser.', kindred: 'Place de marché et son design system.', sundial: 'Un agenda qui suit le soleil.', fable: 'Lire, sans distraction.' };
const card = (id, title, client, year, cover, categories, order, extra = {}) => ({
  _id: `project-${id}`,
  _type: 'project',
  title: fr(title),
  summary: fr(SUMMARIES[id]),
  slug: { _type: 'slug', current: id },
  client,
  year,
  categories: cat(...categories),
  cover: image(cover, title),
  coverRatio: '4 / 3',
  order,
  ...extra,
});

const PROJECTS = [
  card('nimbus', 'Nimbus — Application bancaire', 'Nimbus', '2025', 'nimbus', ['fintech', 'application-mobile', 'brand'], 1, {
    featured: true,
    intro: frText('Une néobanque qui veut rendre la gestion d’un compte aussi simple qu’un message. Refonte de l’application, de la recherche au système de design.'),
    role: fr('Lead product designer, avec deux développeurs et une product manager.'),
    thumbnail: image('nimbus', 'Écran d’accueil de Nimbus'),
    liveLink: { _type: 'link', label: fr('Voir en live'), href: 'https://example.com' },
    skills: ['Product design', 'Illustration', 'IA', 'Design system'].map((s) => ({ _key: key(), ...fr(s) })),
    tools: ['Figma', 'PostHog', 'Claude'],
    meta: keyed([{ _type: 'metaItem', label: fr('Durée'), value: fr('6 mois') }]),
    figures: keyed([
      { _type: 'keyFigure', value: '102', label: fr('Écrans conçus') },
      { _type: 'keyFigure', value: '45', label: fr('Composants') },
      { _type: 'keyFigure', value: '28', label: fr('Entretiens') },
      { _type: 'keyFigure', value: 'x10', label: fr('Utilisateurs actifs') },
    ]),
    chapters: keyed([
      { _type: 'chapter', label: fr('Contexte'), title: fr('Le produit, son public, son ambition.'), body: blocks('Nimbus s’adresse aux 25-35 ans qui gèrent leur argent depuis leur téléphone. L’application existante empilait les fonctions sans hiérarchie.'), media: [media('arc')] },
      { _type: 'chapter', label: fr('Product design'), title: fr('Définir le périmètre de l’expérience.'), body: blocks('Trois parcours prioritaires, un système de navigation à quatre onglets et une bibliothèque de composants partagée avec l’équipe de développement.'), media: [media('loop', '4 / 3', { framed: true }), media('kindred', '4 / 3', { framed: true })] },
      { _type: 'chapter', label: fr('Problème'), title: fr('Comprendre ce qui bloque.'), body: blocks('Douze entretiens et six mois de tickets de support analysés.'), media: [media('aurora', '21 / 9')] },
      { _type: 'chapter', label: fr('Design system'), title: fr('Une bibliothèque partagée avec le code.'), body: blocks('Quarante-cinq composants, des tokens partagés entre Figma et le code, et une documentation que l’équipe consulte vraiment.'), media: [media('sundial', '16 / 9', { framed: true })] },
      { _type: 'chapter', label: fr('Résultats'), title: fr('Ce qui a changé pour les utilisateurs.'), body: blocks('Dix fois plus d’utilisateurs actifs en un an, et deux fois moins de tickets de support sur les virements.'), chart: {
        _type: 'barChart',
        title: fr('Utilisateurs actifs par mois, en milliers (2025)'),
        unit: 'k',
        points: ['Jan.', 'Févr.', 'Mars', 'Avr.', 'Mai', 'Juin', 'Juil.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.'].map((label, i) => ({ _key: key(), _type: 'barChartPoint', label: fr(label), value: [12, 14, 17, 21, 26, 34, 41, 47, 63, 78, 96, 120][i] })),
      } },
    ]),
    testimonial: { _type: 'reference', _ref: 'testimonial-nimbus' },
  }),
  card('arc-health', 'Arc Health — Portail patient', 'Arc Health', '2024', 'arc', ['sante', 'web', 'recherche'], 2, {
    featured: true,
    intro: frText('Un portail où les patients retrouvent leurs rendez-vous, leurs résultats et leurs documents, sans appeler le secrétariat.'),
    role: fr('Product designer, de la recherche aux maquettes.'),
    chapters: keyed([{ _type: 'chapter', label: fr('Contexte'), title: fr('Un portail que les patients ouvrent vraiment.'), body: blocks('Étude de cas à rédiger.'), media: [media('arc')] }]),
    testimonial: { _type: 'reference', _ref: 'testimonial-arc' },
  }),
  card('loop', 'Loop — Suivi des habitudes', 'Loop', '2024', 'loop', ['bien-etre', 'application-mobile', 'motion'], 3, {
    featured: true,
    intro: frText('Suivre ses habitudes sans culpabiliser : une application douce, animée avec intention.'),
    chapters: keyed([{ _type: 'chapter', label: fr('Contexte'), title: fr('Encourager plutôt que juger.'), body: blocks('Étude de cas à rédiger.'), media: [media('loop')] }]),
    testimonial: { _type: 'reference', _ref: 'testimonial-loop' },
  }),
  card('kindred', 'Kindred — Place de marché', 'Projet personnel', '2024', 'kindred', ['e-commerce', 'design-system', 'brand'], 4, {
    chapters: keyed([{ _type: 'chapter', label: fr('Contexte'), title: fr('Une place de marché pour les créateurs indépendants.'), body: blocks('Étude de cas à rédiger.'), media: [media('kindred')] }]),
  }),
  card('sundial', 'Sundial — Agenda', 'Projet personnel', '2024', 'sundial', ['productivite', 'web'], 5, {
    chapters: keyed([{ _type: 'chapter', label: fr('Contexte'), title: fr('Un agenda qui respire.'), body: blocks('Étude de cas à rédiger.'), media: [media('sundial')] }]),
  }),
  card('fable', 'Fable — Application de lecture', 'Projet personnel', '2023', 'fable', ['medias', 'application-mobile', 'illustration'], 6, {
    chapters: keyed([{ _type: 'chapter', label: fr('Contexte'), title: fr('Lire sans distraction.'), body: blocks('Étude de cas à rédiger.'), media: [media('fable')] }]),
  }),
];

// ---------- Services ----------
const SERVICES = [
  ['design-produit', 'Design produit', 'Rendre les produits complexes simples à utiliser. Je relie les besoins des utilisateurs, les objectifs métier et les détails qui font la qualité d’une interface.', ['Exploration', 'Parcours utilisateurs', 'UX / UI'], 'cursor-click', 'nimbus', 'Des produits complexes, simples à utiliser.', 'compass'],
  ['design-systems', 'Systèmes de design', 'Donner un langage cohérent à votre produit. Des composants réutilisables et des règles claires pour aider les équipes à concevoir avec confiance.', ['Composants', 'Variables', 'Documentation'], 'stack', 'kindred', 'Un langage commun pour vos équipes.', 'stack'],
  ['web', 'Web et interactions', 'Transformer une idée forte en une expérience numérique singulière. Des sites soignés, des prototypes et des animations au service de l’usage.', ['Direction artistique', 'Framer', 'Prototypage'], 'sparkle', 'sundial', 'Des sites soignés, animés avec intention.', 'cursor-click'],
].map(([id, title, description, details, icon, preview, summary, menuIcon], i) => ({
  _id: `service-${id}`,
  _type: 'service',
  title: fr(title),
  summary: fr(summary),
  menuIcon,
  description: frText(description),
  details: details.map((d) => ({ _key: key(), ...fr(d) })),
  icon,
  preview: image(preview, title),
  order: i + 1,
}));

// ---------- Lab ----------
// Les trois premiers vont aussi sur l'accueil ; la page Lab les montre tous, filtrables par type.
const LAB = [
  ['aurora', 'Aurora — Identité animée', 'Animation', '2025', 'lime', '1 / 1', 'visual', 'Une graisse qui suit la lumière ambiante. Gardé pour les titres de ce site.'],
  ['fable', 'Fable — Couvertures illustrées', 'Illustration', '2023', 'pink', '3 / 4', 'visual', 'Une page qui se tourne au rythme du lecteur. Le geste est resté, l’application non.'],
  ['sundial', 'Sundial — Exploration UI', 'Exploration UI', '2024', 'blue', '4 / 3', 'product', 'La saisie en langage naturel fait gagner du temps, à condition de montrer ce qu’elle a compris.'],
  ['kindred', 'Kindred — Place de marché', 'E-commerce', '2024', 'paper', '4 / 5', 'product', 'Ce que j’en ai tiré : un tunnel d’achat en trois écrans, repris depuis dans un projet client.'],
  ['loop', 'Tokens en direct', 'Outil', '2025', 'ink', '3 / 2', 'tool', 'Un plugin qui pousse les tokens de Figma vers le code. Base du design system de ce site.'],
  ['arc', 'Vanités animées', 'Illustration', '2026', 'pink', '4 / 5', 'visual', 'Sablier, bougie, rose : la série d’illustrations, mise en mouvement image par image.'],
].map(([cover, title, kind, year, tone, ratio, category, note], i) => ({
  _id: `lab-${cover}`,
  _type: 'lab',
  title: fr(title),
  media: { _type: 'projectMedia', kind: 'image', image: image(cover, title), ratio, framed: false, scrollZoom: false },
  kind: fr(kind),
  category,
  note: frText(note),
  year,
  tone,
  order: i + 1,
}));

// ---------- Page Services ----------
const offer = (title, description, details) => ({ _type: 'serviceOffer', _key: key(), title: fr(title), description: frText(description), details: keyed(details.map(fr)) });
const SERVICES_PAGE = {
  _id: 'servicesPage',
  _type: 'servicesPage',
  title: fr('Services : du produit à la marque'),
  families: [
    {
      _type: 'serviceFamily',
      _key: key(),
      anchor: 'produit',
      label: fr('Produit'),
      title: fr('Des produits *clairs.*'),
      description: frText('Pour les équipes produit qui ont besoin d’un designer senior, le temps d’un projet ou de quelques mois.'),
      offers: [
        offer('Diagnostic produit', 'Deux semaines pour savoir où le parcours perd des utilisateurs, et quoi corriger en premier.', ['Audit UX', 'Données', 'Entretiens', 'Plan priorisé']),
        offer('Conception de produit', 'De la question de départ à l’interface livrée, testée avec de vraies personnes.', ['Discovery', 'Prototypes', 'Tests', 'Interfaces']),
        offer('Design system', 'Des composants et des règles partagés entre le design et le code, documentés.', ['Tokens', 'Composants', 'Storybook', 'Gouvernance']),
        offer('Renfort d’équipe', 'Un designer senior intégré à votre équipe produit, pour quelques mois.', ['Rituels', 'Revues', 'Mentorat']),
      ],
    },
    {
      _type: 'serviceFamily',
      _key: key(),
      anchor: 'marque',
      label: fr('Marque et création'),
      title: fr('Des marques qui *se retiennent.*'),
      description: frText('Pour les fondateurs et les petites marques qui veulent une identité complète, du logo au site.'),
      offers: [
        offer('Identité visuelle', 'Un nom qui prend forme : logo, couleurs, lettres et règles d’usage.', ['Logo', 'Palette', 'Typographie', 'Charte']),
        offer('Site vitrine', 'Un site qui porte la marque et se met à jour sans développeur.', ['Direction artistique', 'Maquettes', 'Framer ou Next.js']),
        offer('Motion et illustration', 'Un logo qui s’anime, des illustrations qui donnent une voix à la marque.', ['Animation de logo', 'Illustrations', 'Icônes animées']),
      ],
    },
  ],
  methodHeader: head('Méthode', 'Cinq étapes, dans cet ordre.', 'La même méthode pour un produit ou une marque ; seule la part de chaque étape change.'),
  methodSteps: keyed(
    [
      ['Comprendre', 'Entretiens, données, contraintes : poser le vrai problème avant de dessiner.'],
      ['Explorer', 'Plusieurs pistes, vite, du papier au prototype. On garde celle qui tient.'],
      ['Tester', 'De vraies personnes sur de vraies tâches. Ce qui ne marche pas part.'],
      ['Livrer', 'Composants, spécifications et suivi avec l’équipe jusqu’à la mise en ligne.'],
      ['Mesurer', 'Les indicateurs fixés au départ, relevés après la mise en ligne.'],
    ].map(([label, description]) => ({ _type: 'methodStep', label: fr(label), description: frText(description) })),
  ),
  formatsHeader: head('Formats', 'Trois façons de travailler ensemble.'),
  formats: keyed(
    [
      ['Mission', 'Un projet, un objectif', 'Périmètre, durée et budget fixés au départ. De deux semaines à quelques mois.'],
      ['Renfort', 'Dans votre équipe', 'Deux à cinq jours par semaine, dans vos rituels et vos outils.'],
      ['Forfait', 'Une marque clés en main', 'Identité et site livrés ensemble, avec un prix annoncé avant de commencer.'],
    ].map(([eyebrow, title, description]) => ({ _type: 'format', eyebrow: fr(eyebrow), title: fr(title), description: frText(description) })),
  ),
  faqHeader: head('Questions', 'Avant de se lancer.'),
  faq: keyed(
    [
      ['Travaillez-vous à distance ?', 'Oui, depuis Lyon, avec des ateliers sur place quand ils sont utiles.'],
      ['Combien coûte un projet ?', 'Cela dépend du périmètre. Un diagnostic produit commence à deux semaines ; chaque proposition annonce son prix avant de démarrer.'],
      ['Pouvez-vous reprendre un projet en cours ?', 'Oui. Les premiers jours servent à lire l’existant et à rencontrer l’équipe.'],
      ['Qui livre le code ?', 'Votre équipe de développement, avec des composants et des spécifications prêts à intégrer. Pour un site vitrine, je peux livrer le site lui-même.'],
    ].map(([question, answer]) => ({ _type: 'faqItem', question: fr(question), answer: frText(answer) })),
  ),
};

// ---------- Page À propos ----------
const ABOUT_PAGE = {
  _id: 'aboutPage',
  _type: 'aboutPage',
  heroVariant: 'stage',
  firstName: 'Fabien',
  lastName: 'Michaud',
  claim: fr('Interfaces sérieuses. *Idées qui dessinent.*'),
  bio: frText('Designer produit et marque, depuis plus de dix ans. Derrière chaque écran, il y a une personne. *Je dessine pour elle.*'),
  statement: frText('Je suis Fabien [portrait] designer produit. Je conçois ce qu’il faut faire, puis je lui donne *une forme* *qu’on retient.*'),
  portrait: image('portrait', 'Portrait de Fabien'),
  statementFoot: fr('Plus de dix ans · produit, marque, illustration, motion'),
  heroLink: { _type: 'link', label: fr('Voir les projets'), href: '/projets' },
  pathHeader: head('Parcours', 'Du graphisme au produit.'),
  pathSteps: keyed(
    [
      ['Au début', 'Graphiste et illustrateur', 'Indépendant', 'Identités, affiches, illustrations : le goût de la forme avant celui des interfaces.'],
      ['Avant', 'Designer produit', 'Équipes produit et agences', 'Applications, sites et identités pour la banque, la santé et les médias.'],
      ['Aujourd’hui', 'Designer produit senior', 'Éditeur SaaS', 'Produit, design system et marque d’un logiciel pour le commerce.'],
    ].map(([years, title, place, text]) => ({ _type: 'pathStep', years: fr(years), title: fr(title), place: fr(place), text: frText(text) })),
  ),
  pathLink: { _type: 'link', label: fr('CV et LinkedIn'), href: 'https://www.linkedin.com' },
  principlesHeader: head('Philosophie', 'Ce qui guide chaque projet.'),
  principles: keyed(
    [
      ['Comprendre avant de dessiner.', 'Les bonnes questions font gagner plus de temps que les bons pixels.'],
      ['Une interface claire est une marque qu’on respecte.', 'Le produit et l’identité parlent la même langue, ou aucune des deux ne porte.'],
      ['Tester tôt, mesurer après.', 'Une idée ne vaut que confrontée aux vrais usages.'],
      ['Le détail, quand l’essentiel est en place.', 'Un état vide, une erreur, une attente : c’est là que la confiance se gagne.'],
    ].map(([title, description]) => ({ _type: 'principle', title: fr(title), description: frText(description) })),
  ),
  toolkitHeader: head('Compétences et outils', 'Ce qu’il y a dans la trousse.'),
  skills: keyed(['Stratégie produit', 'Recherche utilisateur', 'Parcours utilisateurs', 'UX / UI design', 'Design systems', 'Prototypage', 'Direction artistique', 'Interaction design', 'Accessibilité', 'Design sprint', 'No code', 'Illustration'].map(fr)),
  tools: keyed(
    [
      ['figma', 'Design & prototypage'],
      ['framer', 'Sites & interactions'],
      ['illustrator', 'Illustration vectorielle'],
      ['photoshop', 'Retouche & composition'],
      ['indesign', 'Édition & mise en page'],
      ['canva', 'Visuels de communication'],
      ['notion', 'Documentation'],
      ['github', 'Code & revues'],
      ['claude', 'Exploration & prototypes'],
      ['slack', 'Collaboration'],
    ].map(([tool, description]) => ({ _type: 'aboutPageTool', tool, description: fr(description) })),
  ),
  sideHeader: head('À côté', 'Ce qui nourrit le reste.', 'Une série de vanités, entre memento mori et graphisme.'),
  vanities: keyed(
    [
      ['Sablier', 'hourglass'],
      ['Rose', 'rose'],
      ['Bougie', 'candle'],
      ['Crâne', 'skull'],
      ['Montre à gousset', 'watch'],
      ['Phalène', 'moth'],
    ].map(([name, icon]) => ({ _type: 'vanity', name: fr(name), icon })),
  ),
  sideLinks: keyed(
    [
      ['Le Lab', 'Prototypes, outils et petites choses animées, chaque mois.', '/lab'],
      ['Ce site', 'Son design system est public : composants, règles et décisions.', 'https://github.com/Fhaaabile'],
    ].map(([title, description, href]) => ({ _type: 'sideLink', title: fr(title), description: fr(description), href })),
  ),
};

// ---------- Page Lab ----------
const LAB_PAGE = {
  _id: 'labPage',
  _type: 'labPage',
  title: fr('Lab'),
  intro: frText('Essayer avant d’en avoir besoin. Prototypes, outils et petites choses animées : ce qui marche ici finit souvent dans un projet client.'),
};

// ---------- Page Contact et questions fréquentes ----------
const CONTACT_PAGE = {
  _id: 'contactPage',
  _type: 'contactPage',
  askNeed: fr('Bonjour. Vous avez *quelque chose* en tête ?'),
  needs: keyed(['Un produit', 'Une marque', 'Les deux', 'Je ne sais pas encore'].map(fr)),
  askBudget: fr('Une *fourchette*, et pour quand ?'),
  budget: { _type: 'object', min: 2000, max: 40000, step: 1000, from: 6000, to: 15000 },
  when: keyed(['Dès que possible', 'Ce trimestre', 'Plus tard'].map(fr)),
  askProject: fr('Racontez-moi *le projet.*'),
  askYou: fr('Et *vous*, c’est ?'),
  bookingLabel: fr('Réserver un appel de 20 min'),
  faqHeader: head('Questions fréquentes', 'Avant de se lancer.', 'Les réponses aux questions qu’on me pose le plus souvent.'),
};

const FAQ = [
  ['start', 'De quoi avez-vous besoin pour commencer ?', 'D’un problème à résoudre plus que d’une solution : vos objectifs, vos contraintes, ce que vous savez déjà de vos utilisateurs. Un premier appel de vingt minutes suffit pour cadrer.'],
  ['start', 'Combien de temps dure un projet ?', 'Deux semaines pour un audit UX, six à douze semaines pour une refonte produit, et un accompagnement au long cours se compte en mois. Le planning se cale après le premier atelier.'],
  ['work', 'Travaillez-vous avec nos développeurs ?', 'Oui, dès le début. Les composants et les tokens sont pensés pour le code, et je reste disponible pendant l’intégration pour arbitrer les détails.'],
  ['work', 'Et si nous avons déjà un design system ?', 'Tant mieux : on part de l’existant. J’audite ce qui tient, ce qui manque, et je fais évoluer la bibliothèque sans tout casser.'],
  ['after', 'Que se passe-t-il après la mise en ligne ?', 'On mesure. Les premiers retours d’usage décident de la suite : ajustements, nouvelles fonctionnalités ou passage de relais à votre équipe, documentation à l’appui.'],
].map(([topic, question, answer], i) => ({ _id: `faq-${i + 1}`, _type: 'faq', topic, question: fr(question), answer: blocks(answer), order: i + 1 }));

// ---------- Réglages ----------
const SETTINGS = {
  _id: 'settings',
  _type: 'settings',
  name: 'Fabien Michaud',
  role: fr('Designer produit et marque'),
  disciplines: ['Design produit', 'Brand design', 'Motion design'].map((d) => ({ _key: key(), ...fr(d) })),
  city: 'Paris',
  timeZone: 'Europe/Paris',
  email: 'hello@fabienmichaud.com',
  cta: { _type: 'link', label: fr('Parlons-en'), href: '/contact' },
  availabilityStatus: 'available',
  availabilityLabel: fr('Disponible'),
  availabilityDetail: fr('dès janvier'),
  projectsContact: { _type: 'object', label: fr('La suite'), title: fr('Un projet qui ressemble à l’un de ceux-ci ?'), note: fr('Racontez-le-moi en quelques lignes.') },
  footerDescription: frText('Une idée de produit ou un problème complexe ? Donnons-lui une forme claire, utile et agréable à utiliser.'),
};


// ---------- Accueil ----------
const HOME = {
  _id: 'home',
  _type: 'home',
  heroEyebrow: fr('Product Designer — Portfolio'),
  heroTitle: fr('Des produits'),
  heroWords: ['qui font sens.', 'qui tiennent.', 'qui marquent.', 'qui durent.'].map((w) => ({ _key: key(), ...fr(w) })),
  heroIntro: frText('Je transforme les problèmes complexes en interfaces simples et agréables à utiliser, de la première esquisse au produit final.'),
  heroMedia: image('aurora'),
  heroCaption: fr('Des idées en mouvement'),
  featuredProjects: ['nimbus', 'arc-health', 'loop'].map((id) => ref(`project-${id}`)),
  skillRows: keyed([
    { _type: 'skillRow', items: keyed([{ _type: 'skill', label: fr('Design produit'), tone: 'lime' }, { _type: 'skill', label: fr('Recherche') }, { _type: 'skill', label: fr('Design systems'), tone: 'pink' }, { _type: 'skill', label: fr('Prototypage') }]) },
    { _type: 'skillRow', items: keyed([{ _type: 'skill', label: fr('Direction artistique') }, { _type: 'skill', label: fr('Interaction'), tone: 'blue' }, { _type: 'skill', label: fr('Illustration') }, { _type: 'skill', label: fr('Animation'), tone: 'paper' }]) },
  ]),
  manifesto: keyed(
    [
      ['Comprendre avant de dessiner.', 'Les meilleures interfaces commencent par les bonnes questions, pas par des pixels.'],
      ['Le simple demande du travail.', 'Retirer, regrouper, nommer : la simplicité se construit.'],
      ['Les détails font le produit.', 'Un état vide, une erreur, une attente : c’est là que la confiance se gagne.'],
      ['Un système plutôt qu’une collection.', 'Des règles partagées libèrent les équipes au lieu de les brider.'],
      ['Livrer, mesurer, recommencer.', 'Une idée ne vaut que confrontée aux vrais usages.'],
    ].map(([title, description]) => ({ _type: 'belief', title: fr(title), description: frText(description) })),
  ),
  statement: keyed([
    { _type: 'statementText', text: fr('Je conçois des produits') },
    { _type: 'statementMedia', image: image('nimbus'), shape: 'rounded', rotate: -6 },
    { _type: 'statementMark', text: fr('clairs'), tone: 'lime' },
    { _type: 'statementText', text: fr(', des systèmes') },
    { _type: 'statementMedia', image: image('kindred'), shape: 'circle' },
    { _type: 'statementText', text: fr('qui') },
    { _type: 'statementMark', text: fr('tiennent'), tone: 'pink' },
    { _type: 'statementText', text: fr('et des sites qui') },
    { _type: 'statementMark', text: fr('marquent'), tone: 'blue' },
    { _type: 'statementMedia', image: image('aurora'), shape: 'rounded', rotate: 8 },
    { _type: 'statementText', text: fr('.') },
  ]),
  servicesHeader: head('Services', 'La clarté, jusque dans les détails.', 'De la première question à la dernière interaction.'),
  features: keyed(
    [
      ['Productivité', 'Un e-mail devient une tâche', 'Une ligne de la boîte de réception, un raccourci, et l’action part dans le bon projet.', 'inbox'],
      [null, 'Un indicateur qui parle', 'La courbe, la tendance et la valeur du jour, sans tableau de bord à déchiffrer.', 'insights'],
      [null, 'Des composants vivants', 'Chaque état dessiné, chaque interaction prévue, prête pour le code.', 'components'],
      ['IA', 'L’assistant résume', 'Les retours d’un atelier en trois points et deux idées, en un clic.', 'assistant'],
      [null, 'Relire ensemble', 'Des commentaires épinglés au bon endroit, et des décisions qui ne se perdent pas.', 'review'],
      [null, 'Des tokens partagés', 'Les mêmes variables dans Figma et dans le code, du nuancier aux espacements.', 'tokens'],
    ].map(([eyebrow, title, description, illustration]) => ({ _type: 'featureCard', ...(eyebrow ? { eyebrow: fr(eyebrow) } : {}), title: fr(title), description: frText(description), illustration })),
  ),
  steps: keyed(
    [
      ['Esquisser', 'Comprendre le problème, puis le dessiner simplement.', ['Entretiens', 'Parcours', 'Wireframes'], 'research'],
      ['Structurer', 'Poser les briques et les règles qui tiendront dans le temps.', ['Composants', 'Tokens', 'Documentation'], 'system'],
      ['Faire vivre', 'Relier les écrans en un parcours fluide, jusqu’à la mise en ligne.', ['Prototypes', 'Animations', 'Recette'], 'interface'],
    ].map(([title, text, tags, scene]) => ({ _type: 'processStep', title: fr(title), text: frText(text), tags: tags.map((t) => ({ _key: key(), ...fr(t) })), scene })),
  ),
  offersHeader: head('Offres', 'Ce que je livre. Des façons d’avancer vite.', 'Quatre formats, du diagnostic de deux semaines à l’accompagnement au long cours.'),
  offers: keyed(
    [
      ['2 semaines', 'Audit UX', 'Ce qui freine vos utilisateurs, classé par impact.', ['Parcours analysés', 'Plan d’action', 'Quick wins'], 'lime'],
      ['5 jours', 'Sprint produit', 'Une idée testée avec de vrais utilisateurs en une semaine.', ['Atelier', 'Prototype', 'Tests'], 'pink'],
      ['6 à 12 semaines', 'Design system', 'Des composants et des règles que l’équipe utilise vraiment.', ['Tokens', 'Composants', 'Documentation'], 'blue'],
      ['Au long cours', 'Accompagnement', 'Un designer senior dans votre équipe, à votre rythme.', ['Discovery', 'Delivery', 'Mentorat'], 'paper'],
    ].map(([eyebrow, title, description, deliverables, tone]) => ({ _type: 'offer', eyebrow: fr(eyebrow), title: fr(title), description: frText(description), deliverables: deliverables.map((d) => ({ _key: key(), ...fr(d) })), tone })),
  ),
  projectsHeader: head('Projets choisis', 'Quelques projets qui prennent vie.', 'Des produits numériques utiles, avec une intention et un parti pris.'),
  portfolio: keyed(
    [
      ['nimbus', 'Nimbus, application bancaire', null],
      ['arc', 'Arc Health, portail patient', '1 / 1'],
      ['loop', 'Loop, suivi des habitudes', '3 / 4'],
      ['kindred', 'Kindred, place de marché', null],
      ['sundial', 'Sundial, agenda', '16 / 10'],
      ['aurora', 'Aurora, identité animée', '1 / 1'],
      ['fable', 'Fable, lecture', '3 / 4'],
    ].map(([name, alt, ratio]) => ({ _type: 'portfolioImage', image: image(name, alt), ...(ratio ? { ratio } : {}) })),
  ),
  labHeader: head('Le Lab', 'Un peu de place pour explorer.', 'Projets personnels, expérimentations et idées à explorer.'),
  labNotes: keyed([
    { _type: 'labNote', eyebrow: fr('Carnet'), title: fr('Une expérimentation par mois.'), description: frText('Interfaces vocales, typographie variable, petits outils : le Lab sert à essayer avant d’en avoir besoin.'), tone: 'ink' },
    { _type: 'labNote', title: fr('Prototypes vivants'), description: frText('Des maquettes qui se cliquent, pour décider sur pièce.'), illustration: 'components' },
    { _type: 'labNote', eyebrow: fr('En cours'), title: fr('Kindred 2'), description: frText('Une place de marché pensée pour les créateurs indépendants.'), tone: 'lime', href: '/projets/kindred' },
  ]),
  convictionsHeader: head('Convictions', 'Ce en quoi je crois.', 'Cinq principes qui guident chaque projet, du premier atelier à la mise en ligne.'),
  aboutLabel: fr('Derrière les pixels'),
  aboutStatement: fr('Designer produit de métier. Curieux de nature.'),
  aboutBio: frText('Je suis Fabien Michaud. Depuis plus de 13 ans, j’aide les équipes à transformer des défis complexes en interfaces claires et utiles.'),
  aboutTagline: fr('Une démarche réfléchie. Une approche concrète. Le goût de l’inattendu.'),
  aboutFigures: keyed(
    [
      ['13+', 'Années d’expérience', 'Des agences aux équipes produit, du premier écran au système de design complet.', 'aurora'],
      ['45+', 'Projets accompagnés', 'Banque, santé, commerce, médias : des produits utiles, utilisés tous les jours.', 'nimbus'],
      ['20+', 'Équipes partenaires', 'Designers, développeurs et product managers, avec qui l’exigence est partagée.', 'kindred'],
      ['6', 'Disciplines', 'Produit, recherche, systèmes, web, illustration et animation.', 'sundial'],
    ].map(([value, label, description, media]) => ({ _type: 'keyFigure', value, label: fr(label), description: frText(description), media: image(media) })),
  ),
  aboutClients: head('', 'Au fil des collaborations', 'Des marques et des équipes avec qui j’ai eu le plaisir de travailler.'),
  skillsHeader: head('Compétences', 'Du sens. Puis des pixels.', 'Relier la stratégie, l’expérience et le détail.'),
  skills: ['Stratégie produit', 'Recherche utilisateur', 'Parcours utilisateurs', 'UX / UI design', 'Design systems', 'Prototypage', 'Direction artistique', 'Interaction design', 'Accessibilité', 'Design sprint', 'No code', 'Illustration'].map((s) => ({ _key: key(), ...fr(s) })),
  toolsHeader: head('Outils', 'Ma boîte à outils.', 'De la première idée à la mise en ligne.'),
  tools: keyed(
    [
      ['figma', 'Design & prototypage', true],
      ['framer', 'Sites & interactions'],
      ['illustrator', 'Illustration vectorielle'],
      ['photoshop', 'Retouche & composition'],
      ['indesign', 'Édition & mise en page'],
      ['canva', 'Visuels de communication'],
      ['notion', 'Documentation'],
      ['github', 'Code & revues'],
      ['claude', 'Exploration & prototypes'],
      ['slack', 'Collaboration'],
    ].map(([tool, description, primary]) => ({ _type: 'aboutTool', tool, description: fr(description), primary: Boolean(primary) })),
  ),
  testimonialsHeader: head('Témoignages', 'Ils en parlent mieux que moi.', 'Quelques mots des équipes avec qui j’ai travaillé.'),
  assistantHeader: head('Assistant', 'Une question ? Il répond. À côté.', 'Un assistant très sûr de lui, et très peu fiable. Pour les vraies réponses, il y a Fabien.'),
  contact: { _type: 'object', label: fr('La suite'), title: fr('Tout commence par une conversation.'), note: fr('Une idée en tête ? Donnons-lui forme ensemble.') },
  stickers: keyed([
    { _type: 'sticker', label: fr('Fait à Paris'), icon: 'map-pin', tone: 'paper', rotate: -8, x: 41, y: 1.1 },
    { _type: 'sticker', label: fr('Nouveau'), shape: 'burst', tone: 'accent', rotate: 12, x: 89, y: 1.2 },
    { _type: 'sticker', image: image('sticker-cursor', 'Curseur'), rotate: -10, x: 44, y: 7.8 },
    { _type: 'sticker', label: fr('13'), caption: fr('ans de métier'), shape: 'circle', tone: 'secondary', rotate: -10, x: 34, y: 9.4 },
    { _type: 'sticker', label: fr('Design systems'), icon: 'heart', tone: 'tertiary', rotate: 6, x: 80, y: 16.5 },
    { _type: 'sticker', image: image('sticker-coffee', 'Café'), rotate: 8, x: 90, y: 40 },
    { _type: 'sticker', image: image('sticker-pencil', 'Crayon'), rotate: 0, x: 2, y: 47 },
  ]),
};

const docs = [SETTINGS, HOME, SERVICES_PAGE, ABOUT_PAGE, LAB_PAGE, CONTACT_PAGE, ...CATEGORIES, ...TESTIMONIALS, ...PROJECTS, ...SERVICES, ...LAB, ...FAQ];
writeFileSync(new URL('../../sanity/seed/data.ndjson', import.meta.url), docs.map((d) => JSON.stringify(d)).join('\n') + '\n');
console.log(`✓ sanity/seed/data.ndjson : ${docs.length} documents`);
