// Pages Services, À propos, Lab et Contact : un document unique chacune, qui remplit le gabarit de la page dans le
// design system (D-130), section par section, dans l'ordre de la page. Une section laissée vide ne s'affiche pas.
// Mot en relief : entourez-le d'astérisques, « Des produits *clairs.* ».
import { BulbOutlineIcon } from '@sanity/icons/BulbOutline';
import { CaseIcon } from '@sanity/icons/Case';
import { EnvelopeIcon } from '@sanity/icons/Envelope';
import { UserIcon } from '@sanity/icons/User';
import { defineArrayMember, defineField, defineType } from 'sanity';
import { ABOUT_HEROES, TOOLS, VANITIES } from '../../lib/options';

export const SERVICES_PAGE_ID = 'servicesPage';
export const ABOUT_PAGE_ID = 'aboutPage';
export const LAB_PAGE_ID = 'labPage';
export const CONTACT_PAGE_ID = 'contactPage';

const EMPHASIS = 'Mot en relief entre astérisques : « Des produits *clairs.* ».';

/** En-tête de section : étiquette, titre, chapeau (le numéro suit les sections présentes). */
const header = (name: string, title: string, group?: string) =>
  defineField({
    name,
    title,
    type: 'object',
    group,
    options: { collapsible: true, collapsed: false },
    fields: [
      defineField({ name: 'label', title: 'Étiquette', description: 'Petit mot au-dessus du titre, repris dans le Dock.', type: 'localeString' }),
      defineField({ name: 'title', title: 'Titre', type: 'localeString' }),
      defineField({ name: 'description', title: 'Chapeau', type: 'localeText' }),
    ],
  });

const question = defineArrayMember({
  type: 'object',
  name: 'faqItem',
  title: 'Question',
  fields: [
    defineField({ name: 'question', title: 'Question', type: 'localeString', validation: (r) => r.required() }),
    defineField({ name: 'answer', title: 'Réponse', type: 'localeText', validation: (r) => r.required() }),
  ],
  preview: { select: { title: 'question.fr' } },
});

export const servicesPage = defineType({
  name: 'servicesPage',
  title: 'Services',
  type: 'document',
  icon: CaseIcon,
  groups: [
    { name: 'offers', title: 'Offres', default: true },
    { name: 'method', title: 'Méthode' },
    { name: 'formats', title: 'Formats' },
    { name: 'faq', title: 'Questions' },
  ],
  fields: [
    defineField({ name: 'title', title: 'Titre de la page', description: 'Pour l’onglet et les lecteurs d’écran : « Services : du produit à la marque ».', type: 'localeString', group: 'offers' }),
    defineField({
      name: 'families',
      title: 'Familles d’offres',
      description: 'Une moitié du héros chacune, puis leur section. Deux en général : Produit, Marque et création.',
      type: 'array',
      group: 'offers',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'serviceFamily',
          title: 'Famille',
          fields: [
            defineField({ name: 'anchor', title: 'Ancre', description: 'Adresse de la section dans la page : « produit », « marque ».', type: 'string', validation: (r) => r.required().regex(/^[a-z0-9-]+$/, { name: 'minuscules et tirets' }) }),
            defineField({ name: 'label', title: 'Étiquette', type: 'localeString', validation: (r) => r.required() }),
            defineField({ name: 'title', title: 'Titre', description: EMPHASIS, type: 'localeString', validation: (r) => r.required() }),
            defineField({ name: 'description', title: 'Chapeau', type: 'localeText' }),
            defineField({
              name: 'offers',
              title: 'Offres',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  name: 'serviceOffer',
                  title: 'Offre',
                  fields: [
                    defineField({ name: 'title', title: 'Titre', type: 'localeString', validation: (r) => r.required() }),
                    defineField({ name: 'description', title: 'Description', type: 'localeText' }),
                    defineField({ name: 'details', title: 'Ce qui est compris', type: 'array', of: [defineArrayMember({ type: 'localeString' })], validation: (r) => r.max(6) }),
                  ],
                  preview: { select: { title: 'title.fr' } },
                }),
              ],
            }),
          ],
          preview: { select: { title: 'label.fr', subtitle: 'title.fr' } },
        }),
      ],
    }),
    header('methodHeader', 'En-tête de la méthode', 'method'),
    defineField({
      name: 'methodSteps',
      title: 'Étapes',
      type: 'array',
      group: 'method',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'methodStep',
          title: 'Étape',
          fields: [
            defineField({ name: 'label', title: 'Nom', type: 'localeString', validation: (r) => r.required() }),
            defineField({ name: 'description', title: 'Description', type: 'localeText' }),
          ],
          preview: { select: { title: 'label.fr' } },
        }),
      ],
    }),
    header('formatsHeader', 'En-tête des formats', 'formats'),
    defineField({
      name: 'formats',
      title: 'Formats',
      type: 'array',
      group: 'formats',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'format',
          title: 'Format',
          fields: [
            defineField({ name: 'eyebrow', title: 'Surtitre', description: '« Mission », « Renfort ».', type: 'localeString' }),
            defineField({ name: 'title', title: 'Titre', type: 'localeString', validation: (r) => r.required() }),
            defineField({ name: 'description', title: 'Description', type: 'localeText' }),
          ],
          preview: { select: { title: 'title.fr', subtitle: 'eyebrow.fr' } },
        }),
      ],
    }),
    header('faqHeader', 'En-tête des questions', 'faq'),
    defineField({ name: 'faq', title: 'Questions', type: 'array', group: 'faq', of: [question] }),
  ],
  preview: { prepare: () => ({ title: 'Services' }) },
});

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'À propos',
  type: 'document',
  icon: UserIcon,
  groups: [
    { name: 'hero', title: 'Héros', default: true },
    { name: 'path', title: 'Parcours' },
    { name: 'principles', title: 'Philosophie' },
    { name: 'toolkit', title: 'Compétences et outils' },
    { name: 'side', title: 'À côté' },
  ],
  fields: [
    defineField({ name: 'heroVariant', title: 'Héros', type: 'string', group: 'hero', options: { list: ABOUT_HEROES, layout: 'radio' }, initialValue: 'stage' }),
    defineField({ name: 'firstName', title: 'Prénom', description: 'Héros illustré : en plein, qui défile.', type: 'string', group: 'hero', hidden: ({ document }) => document?.heroVariant === 'type' }),
    defineField({ name: 'lastName', title: 'Nom', description: 'Héros illustré : au trait, qui défile.', type: 'string', group: 'hero', hidden: ({ document }) => document?.heroVariant === 'type' }),
    defineField({ name: 'claim', title: 'Accroche', description: `Héros illustré. ${EMPHASIS}`, type: 'localeString', group: 'hero', hidden: ({ document }) => document?.heroVariant === 'type' }),
    defineField({ name: 'bio', title: 'Présentation', description: `Héros illustré. ${EMPHASIS}`, type: 'localeText', group: 'hero', hidden: ({ document }) => document?.heroVariant === 'type' }),
    defineField({
      name: 'statement',
      title: 'Grande phrase',
      description: 'Héros typographique. Mot en relief entre astérisques ; [portrait] place le portrait dans la phrase.',
      type: 'localeText',
      group: 'hero',
      hidden: ({ document }) => document?.heroVariant !== 'type',
    }),
    defineField({ name: 'portrait', title: 'Portrait', description: 'Héros typographique : glissé dans la phrase.', type: 'figure', group: 'hero', hidden: ({ document }) => document?.heroVariant !== 'type' }),
    defineField({ name: 'statementFoot', title: 'Ligne sous la phrase', description: 'Héros typographique : « Plus de dix ans · produit, marque… ».', type: 'localeString', group: 'hero', hidden: ({ document }) => document?.heroVariant !== 'type' }),
    defineField({ name: 'heroLink', title: 'Lien du héros', description: '« Voir les projets ».', type: 'link', group: 'hero' }),

    header('pathHeader', 'En-tête du parcours', 'path'),
    defineField({
      name: 'pathSteps',
      title: 'Étapes du parcours',
      description: 'Du plus ancien au plus récent : la frise se lit de gauche à droite.',
      type: 'array',
      group: 'path',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'pathStep',
          title: 'Étape',
          fields: [
            defineField({ name: 'years', title: 'Période', description: '« Au début », « 2015 – 2019 », « Aujourd’hui ».', type: 'localeString', validation: (r) => r.required() }),
            defineField({ name: 'title', title: 'Rôle', type: 'localeString', validation: (r) => r.required() }),
            defineField({ name: 'place', title: 'Lieu', type: 'localeString' }),
            defineField({ name: 'text', title: 'Texte', type: 'localeText' }),
          ],
          preview: { select: { title: 'title.fr', subtitle: 'years.fr' } },
        }),
      ],
    }),
    defineField({ name: 'pathLink', title: 'Lien sous la frise', description: '« CV et LinkedIn ».', type: 'link', group: 'path' }),

    header('principlesHeader', 'En-tête de la philosophie', 'principles'),
    defineField({
      name: 'principles',
      title: 'Principes',
      type: 'array',
      group: 'principles',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'principle',
          title: 'Principe',
          fields: [
            defineField({ name: 'title', title: 'Principe', type: 'localeString', validation: (r) => r.required() }),
            defineField({ name: 'description', title: 'Explication', type: 'localeText' }),
          ],
          preview: { select: { title: 'title.fr' } },
        }),
      ],
    }),

    header('toolkitHeader', 'En-tête des compétences et outils', 'toolkit'),
    defineField({ name: 'skills', title: 'Compétences', type: 'array', group: 'toolkit', of: [defineArrayMember({ type: 'localeString' })] }),
    defineField({
      name: 'tools',
      title: 'Outils',
      type: 'array',
      group: 'toolkit',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'aboutPageTool',
          title: 'Outil',
          fields: [
            defineField({ name: 'tool', title: 'Outil', type: 'string', options: { list: TOOLS }, validation: (r) => r.required() }),
            defineField({ name: 'description', title: 'Pour quoi', type: 'localeString' }),
          ],
          preview: { select: { title: 'tool', subtitle: 'description.fr' } },
        }),
      ],
    }),

    header('sideHeader', 'En-tête de « À côté »', 'side'),
    defineField({
      name: 'vanities',
      title: 'Vanités',
      description: 'La série d’illustrations, découverte au survol. Sans illustration, un pictogramme et « Illustration à venir ».',
      type: 'array',
      group: 'side',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'vanity',
          title: 'Vanité',
          fields: [
            defineField({ name: 'name', title: 'Nom', type: 'localeString', validation: (r) => r.required() }),
            defineField({ name: 'icon', title: 'Pictogramme d’attente', type: 'string', options: { list: VANITIES } }),
            defineField({ name: 'image', title: 'Illustration', type: 'figure' }),
          ],
          preview: { select: { title: 'name.fr', media: 'image' } },
        }),
      ],
    }),
    defineField({
      name: 'sideLinks',
      title: 'Liens',
      description: 'Sous la galerie : le Lab, ce site…',
      type: 'array',
      group: 'side',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'sideLink',
          title: 'Lien',
          fields: [
            defineField({ name: 'title', title: 'Titre', type: 'localeString', validation: (r) => r.required() }),
            defineField({ name: 'description', title: 'Texte', type: 'localeString' }),
            defineField({ name: 'href', title: 'Adresse', type: 'url', validation: (r) => r.required().uri({ scheme: ['http', 'https'], allowRelative: true }) }),
          ],
          preview: { select: { title: 'title.fr', subtitle: 'href' } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'À propos' }) },
});

export const labPage = defineType({
  name: 'labPage',
  title: 'Lab',
  type: 'document',
  icon: BulbOutlineIcon,
  fields: [
    defineField({ name: 'title', title: 'Titre', description: 'Brouillé au survol : « Lab ».', type: 'localeString' }),
    defineField({ name: 'intro', title: 'Introduction', type: 'localeText' }),
  ],
  preview: { prepare: () => ({ title: 'Lab', subtitle: 'Les expériences sont les documents « Lab », dans leur ordre.' }) },
});

const choice = defineArrayMember({ type: 'localeString' });

export const contactPage = defineType({
  name: 'contactPage',
  title: 'Contact',
  type: 'document',
  icon: EnvelopeIcon,
  groups: [
    { name: 'brief', title: 'Brief', default: true },
    { name: 'faq', title: 'Questions fréquentes' },
  ],
  fields: [
    defineField({ name: 'askNeed', title: 'Question 1 : le besoin', description: EMPHASIS, type: 'localeString', group: 'brief' }),
    defineField({ name: 'needs', title: 'Réponses possibles au besoin', type: 'array', group: 'brief', of: [choice] }),
    defineField({ name: 'askBudget', title: 'Question 2 : budget et délai', description: EMPHASIS, type: 'localeString', group: 'brief' }),
    defineField({
      name: 'budget',
      title: 'Curseur du budget (€)',
      type: 'object',
      group: 'brief',
      options: { columns: 3 },
      fields: [
        defineField({ name: 'min', title: 'Minimum', type: 'number', initialValue: 2000 }),
        defineField({ name: 'max', title: 'Maximum', type: 'number', initialValue: 40000 }),
        defineField({ name: 'step', title: 'Pas', type: 'number', initialValue: 1000 }),
        defineField({ name: 'from', title: 'Début proposé', type: 'number', initialValue: 6000 }),
        defineField({ name: 'to', title: 'Fin proposée', type: 'number', initialValue: 15000 }),
      ],
    }),
    defineField({ name: 'when', title: 'Réponses possibles au démarrage', type: 'array', group: 'brief', of: [choice] }),
    defineField({ name: 'askProject', title: 'Question 3 : le projet', description: EMPHASIS, type: 'localeString', group: 'brief' }),
    defineField({ name: 'askYou', title: 'Question 4 : la personne', description: EMPHASIS, type: 'localeString', group: 'brief' }),
    defineField({ name: 'bookingLabel', title: 'Libellé du rendez-vous', description: 'Lien vers l’adresse de rendez-vous des réglages : « Réserver un appel de 20 min ».', type: 'localeString', group: 'brief' }),
    header('faqHeader', 'En-tête des questions', 'faq'),
  ],
  preview: { prepare: () => ({ title: 'Contact', subtitle: 'Les questions fréquentes sont les documents « Question », par thème.' }) },
});
