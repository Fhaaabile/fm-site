// Accueil : document unique (id « home ») qui remplit le gabarit HomeTemplate du design system (D-127), section par
// section, dans l'ordre de la page. Une section laissée vide ne s'affiche pas sur le site.
import { HomeIcon } from '@sanity/icons/Home';
import { defineArrayMember, defineField, defineType } from 'sanity';
import { FEATURE_ILLUSTRATIONS, PICTOS, RATIOS, SCENES, STATEMENT_SHAPES, STICKER_SHAPES, STICKER_TONES, TONES, TOOLS } from '../../lib/options';

export const HOME_ID = 'home';

/** En-tête de section : étiquette, titre, chapeau (le numéro suit les sections présentes). */
const header = (name: string, title: string, group: string) =>
  defineField({
    name,
    title,
    type: 'object',
    group,
    options: { collapsible: true, collapsed: false },
    fields: [
      defineField({ name: 'label', title: 'Étiquette', description: 'Petit mot au-dessus du titre : « Services ».', type: 'localeString' }),
      defineField({ name: 'title', title: 'Titre', type: 'localeString' }),
      defineField({ name: 'description', title: 'Chapeau', type: 'localeText' }),
    ],
  });

export const home = defineType({
  name: 'home',
  title: 'Accueil',
  type: 'document',
  icon: HomeIcon,
  groups: [
    { name: 'hero', title: 'Héros', default: true },
    { name: 'statement', title: 'Phrase d’intro' },
    { name: 'services', title: 'Services' },
    { name: 'offers', title: 'Offres' },
    { name: 'projects', title: 'Projets' },
    { name: 'lab', title: 'Lab' },
    { name: 'convictions', title: 'Convictions' },
    { name: 'about', title: 'À propos' },
    { name: 'end', title: 'Fin de page' },
    { name: 'stickers', title: 'Autocollants' },
  ],
  fields: [
    // ---------- Héros ----------
    defineField({ name: 'heroEyebrow', title: 'Surtitre', description: '« Product Designer — Portfolio ».', type: 'localeString', group: 'hero' }),
    defineField({ name: 'heroTitle', title: 'Titre', description: 'Début du titre ; les mots qui roulent le complètent.', type: 'localeString', group: 'hero' }),
    defineField({ name: 'heroWords', title: 'Mots qui roulent', type: 'array', group: 'hero', of: [defineArrayMember({ type: 'localeString' })] }),
    defineField({ name: 'heroIntro', title: 'Introduction', type: 'localeText', group: 'hero' }),
    defineField({ name: 'heroMedia', title: 'Visuel', description: 'Image de la scène à droite du titre.', type: 'figure', group: 'hero' }),
    defineField({ name: 'heroCaption', title: 'Légende du visuel', type: 'localeString', group: 'hero' }),

    // ---------- Phrase d'intro ----------
    defineField({
      name: 'statement',
      title: 'Phrase d’intro',
      description: 'Phrase-manifeste en très gros, sous les logos. Enchaînez des morceaux de texte, des mots surlignés et de petites images.',
      type: 'array',
      group: 'statement',
      of: [
        defineArrayMember({ type: 'object', name: 'statementText', title: 'Texte', fields: [defineField({ name: 'text', title: 'Texte', type: 'localeString' })], preview: { select: { title: 'text.fr' } } }),
        defineArrayMember({
          type: 'object',
          name: 'statementMark',
          title: 'Mot surligné',
          fields: [defineField({ name: 'text', title: 'Mot', type: 'localeString' }), defineField({ name: 'tone', title: 'Couleur', type: 'string', options: { list: TONES.filter((t) => t.value !== 'ink'), layout: 'radio' }, initialValue: 'lime' })],
          preview: { select: { title: 'text.fr', subtitle: 'tone' }, prepare: ({ title, subtitle }) => ({ title: `« ${title ?? ''} »`, subtitle }) },
        }),
        defineArrayMember({
          type: 'object',
          name: 'statementMedia',
          title: 'Image',
          fields: [
            defineField({ name: 'image', title: 'Image', type: 'figure' }),
            defineField({ name: 'shape', title: 'Forme', type: 'string', options: { list: STATEMENT_SHAPES, layout: 'radio' }, initialValue: 'rounded' }),
            defineField({ name: 'rotate', title: 'Rotation', description: 'En degrés, de -12 à 12.', type: 'number', validation: (r) => r.min(-12).max(12) }),
          ],
          preview: { select: { media: 'image' }, prepare: ({ media }) => ({ title: 'Image', media }) },
        }),
      ],
    }),

    // ---------- Services ----------
    header('servicesHeader', 'En-tête', 'services'),
    defineField({
      name: 'features',
      title: 'Ce que je conçois',
      description: 'Cartes illustrées sous les services ; le Dock arrive quand la première atteint le milieu de l’écran.',
      type: 'array',
      group: 'services',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'featureCard',
          fields: [
            defineField({ name: 'eyebrow', title: 'Surtitre', type: 'localeString' }),
            defineField({ name: 'title', title: 'Titre', type: 'localeString', validation: (r) => r.required() }),
            defineField({ name: 'description', title: 'Description', type: 'localeText' }),
            defineField({ name: 'illustration', title: 'Illustration', type: 'string', options: { list: FEATURE_ILLUSTRATIONS }, validation: (r) => r.required() }),
          ],
          preview: { select: { title: 'title.fr', subtitle: 'illustration' } },
        }),
      ],
      validation: (r) => r.max(6),
    }),
    defineField({
      name: 'steps',
      title: 'Démarche',
      description: 'Les étapes défilent, le dessin de l’étape active se trace dans le panneau épinglé.',
      type: 'array',
      group: 'services',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'processStep',
          fields: [
            defineField({ name: 'title', title: 'Étape', type: 'localeString', validation: (r) => r.required() }),
            defineField({ name: 'text', title: 'Texte', type: 'localeText' }),
            defineField({ name: 'tags', title: 'Étiquettes', type: 'array', of: [defineArrayMember({ type: 'localeString' })], validation: (r) => r.max(4) }),
            defineField({ name: 'scene', title: 'Dessin', type: 'string', options: { list: SCENES }, validation: (r) => r.required() }),
          ],
          preview: { select: { title: 'title.fr', subtitle: 'scene' } },
        }),
      ],
      validation: (r) => r.max(4),
    }),

    // ---------- Offres ----------
    header('offersHeader', 'En-tête', 'offers'),
    defineField({
      name: 'offers',
      title: 'Formats',
      type: 'array',
      group: 'offers',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'offer',
          fields: [
            defineField({ name: 'eyebrow', title: 'Durée', description: '« 2 semaines ».', type: 'localeString' }),
            defineField({ name: 'title', title: 'Titre', type: 'localeString', validation: (r) => r.required() }),
            defineField({ name: 'description', title: 'Description', type: 'localeText' }),
            defineField({ name: 'deliverables', title: 'Livrables', type: 'array', of: [defineArrayMember({ type: 'localeString' })], validation: (r) => r.max(4) }),
            defineField({ name: 'tone', title: 'Couleur', type: 'string', options: { list: TONES, layout: 'radio' } }),
          ],
          preview: { select: { title: 'title.fr', subtitle: 'eyebrow.fr' } },
        }),
      ],
      validation: (r) => r.max(4),
    }),

    // ---------- Projets ----------
    header('projectsHeader', 'En-tête', 'projects'),
    defineField({ name: 'featuredProjects', title: 'Projets de l’accueil', description: 'Dans l’ordre d’affichage. À défaut, les projets à la une.', type: 'array', group: 'projects', of: [defineArrayMember({ type: 'reference', to: [{ type: 'project' }] })], validation: (r) => r.unique() }),
    defineField({
      name: 'portfolio',
      title: 'Mur d’images',
      description: 'Captures de projets qui défilent en diagonale, sous les projets.',
      type: 'array',
      group: 'projects',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'portfolioImage',
          fields: [defineField({ name: 'image', title: 'Image', type: 'figure', validation: (r) => r.required() }), defineField({ name: 'ratio', title: 'Proportion', type: 'string', options: { list: RATIOS } })],
          preview: { select: { media: 'image', title: 'image.alt.fr', subtitle: 'ratio' } },
        }),
      ],
    }),
    defineField({
      name: 'skillRows',
      title: 'Bandeau de compétences',
      description: 'Une ou deux rangées géantes qui défilent en sens inverse.',
      type: 'array',
      group: 'projects',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'skillRow',
          title: 'Rangée',
          fields: [
            defineField({
              name: 'items',
              title: 'Compétences',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  name: 'skill',
                  fields: [
                    defineField({ name: 'label', title: 'Libellé', type: 'localeString', validation: (r) => r.required() }),
                    defineField({ name: 'tone', title: 'Couleur', description: 'Une pastille de couleur toutes les trois ou quatre suffit.', type: 'string', options: { list: TONES } }),
                  ],
                  preview: { select: { title: 'label.fr', subtitle: 'tone' } },
                }),
              ],
            }),
          ],
          preview: { select: { a: 'items.0.label.fr', b: 'items.1.label.fr' }, prepare: ({ a, b }) => ({ title: [a, b].filter(Boolean).join(', ') + '…' }) },
        }),
      ],
      validation: (r) => r.max(2),
    }),

    // ---------- Lab ----------
    header('labHeader', 'En-tête', 'lab'),
    defineField({
      name: 'labNotes',
      title: 'Notes du Lab',
      description: 'Cartes glissées entre les projets du Lab (une après chaque projet).',
      type: 'array',
      group: 'lab',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'labNote',
          fields: [
            defineField({ name: 'eyebrow', title: 'Surtitre', type: 'localeString' }),
            defineField({ name: 'title', title: 'Titre', type: 'localeString', validation: (r) => r.required() }),
            defineField({ name: 'description', title: 'Texte', type: 'localeText' }),
            defineField({ name: 'tone', title: 'Couleur', description: 'Sans couleur : carte dégradée avec illustration.', type: 'string', options: { list: TONES } }),
            defineField({ name: 'illustration', title: 'Illustration', type: 'string', options: { list: FEATURE_ILLUSTRATIONS } }),
            defineField({ name: 'href', title: 'Lien', type: 'string' }),
          ],
          preview: { select: { title: 'title.fr', subtitle: 'eyebrow.fr' } },
        }),
      ],
      validation: (r) => r.max(3),
    }),

    // ---------- Convictions ----------
    header('convictionsHeader', 'En-tête', 'convictions'),
    defineField({
      name: 'manifesto',
      title: 'Convictions',
      type: 'array',
      group: 'convictions',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'belief',
          fields: [defineField({ name: 'title', title: 'Conviction', type: 'localeString', validation: (r) => r.required() }), defineField({ name: 'description', title: 'Explication', type: 'localeText' })],
          preview: { select: { title: 'title.fr' } },
        }),
      ],
    }),

    // ---------- À propos ----------
    defineField({ name: 'aboutLabel', title: 'Étiquette', description: '« Derrière les pixels ».', type: 'localeString', group: 'about' }),
    defineField({ name: 'aboutStatement', title: 'Phrase', description: '« Designer produit de métier. Curieux de nature. »', type: 'localeString', group: 'about' }),
    defineField({ name: 'aboutBio', title: 'Présentation', description: 'Se révèle mot à mot au défilement.', type: 'localeText', group: 'about' }),
    defineField({ name: 'aboutTagline', title: 'Signature', type: 'localeString', group: 'about' }),
    defineField({ name: 'aboutPortrait', title: 'Portrait', type: 'figure', group: 'about' }),
    defineField({ name: 'aboutFigures', title: 'Chiffres', description: 'Cartes étirables : l’image se dévoile au survol.', type: 'array', group: 'about', of: [defineArrayMember({ type: 'keyFigure' })], validation: (r) => r.max(4) }),
    header('aboutClients', 'Logos (cartes)', 'about'),
    header('skillsHeader', 'En-tête des compétences', 'about'),
    defineField({ name: 'skills', title: 'Compétences', type: 'array', group: 'about', of: [defineArrayMember({ type: 'localeString' })] }),
    header('toolsHeader', 'En-tête des outils', 'about'),
    defineField({
      name: 'tools',
      title: 'Outils',
      type: 'array',
      group: 'about',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'aboutTool',
          fields: [
            defineField({ name: 'tool', title: 'Outil', type: 'string', options: { list: TOOLS }, validation: (r) => r.required() }),
            defineField({ name: 'description', title: 'Usage', type: 'localeString' }),
            defineField({ name: 'primary', title: 'Mis en avant', type: 'boolean', initialValue: false }),
          ],
          preview: { select: { title: 'tool', subtitle: 'description.fr' } },
        }),
      ],
    }),

    // ---------- Fin de page ----------
    header('testimonialsHeader', 'En-tête des témoignages', 'end'),
    header('assistantHeader', 'En-tête de la section assistant', 'end'),
    defineField({
      name: 'contact',
      title: 'Appel de fin',
      description: 'Bandeau citron juste avant le pied de page.',
      type: 'object',
      group: 'end',
      fields: [
        defineField({ name: 'label', title: 'Étiquette', type: 'localeString' }),
        defineField({ name: 'title', title: 'Titre', type: 'localeString' }),
        defineField({ name: 'note', title: 'Note', type: 'localeString' }),
        defineField({ name: 'action', title: 'Bouton', description: 'Par défaut : l’adresse de contact.', type: 'link' }),
      ],
    }),

    // ---------- Autocollants ----------
    defineField({
      name: 'stickers',
      title: 'Autocollants',
      description: 'Posés dans les marges sur grand écran, déplaçables par le visiteur. Position en % de la page (x de gauche à droite, y de haut en bas).',
      type: 'array',
      group: 'stickers',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'sticker',
          fields: [
            defineField({ name: 'label', title: 'Texte', type: 'localeString' }),
            defineField({ name: 'caption', title: 'Légende', description: 'Sous le texte, pour un rond : « ans de métier ».', type: 'localeString' }),
            defineField({ name: 'image', title: 'Image découpée', description: 'À la place du texte.', type: 'figure' }),
            defineField({ name: 'shape', title: 'Forme', type: 'string', options: { list: STICKER_SHAPES } }),
            defineField({ name: 'tone', title: 'Couleur', type: 'string', options: { list: STICKER_TONES } }),
            defineField({ name: 'icon', title: 'Picto', type: 'string', options: { list: PICTOS } }),
            defineField({ name: 'rotate', title: 'Rotation', type: 'number', validation: (r) => r.min(-30).max(30) }),
            defineField({ name: 'x', title: 'Position x (%)', type: 'number', validation: (r) => r.required().min(0).max(100) }),
            defineField({ name: 'y', title: 'Position y (%)', type: 'number', validation: (r) => r.required().min(0).max(100) }),
          ],
          preview: { select: { title: 'label.fr', subtitle: 'shape', media: 'image' }, prepare: ({ title, subtitle, media }) => ({ title: title ?? 'Image', subtitle, media }) },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Accueil' }) },
});
