// Réglages : document unique (id « settings ») pour tout ce qui est partagé par les pages : identité,
// disponibilité, contact, logos clients, pied de page, référencement par défaut. Le contenu de l'accueil vit dans le document « Accueil ».
import { CogIcon } from '@sanity/icons/Cog';
import { defineArrayMember, defineField, defineType } from 'sanity';
import { AVAILABILITY } from '../../lib/options';

export const SETTINGS_ID = 'settings';

export const settings = defineType({
  name: 'settings',
  title: 'Réglages',
  type: 'document',
  icon: CogIcon,
  groups: [
    { name: 'identity', title: 'Identité', default: true },
    { name: 'availability', title: 'Disponibilité' },
    { name: 'home', title: 'Logos clients' },
    { name: 'projects', title: 'Page Projets' },
    { name: 'footer', title: 'Pied de page' },
    { name: 'seo', title: 'Référencement' },
  ],
  fields: [
    defineField({ name: 'name', title: 'Nom', type: 'string', group: 'identity', initialValue: 'Fabien Michaud', validation: (r) => r.required() }),
    defineField({ name: 'role', title: 'Métier', type: 'localeString', group: 'identity', validation: (r) => r.required() }),
    defineField({ name: 'avatar', title: 'Portrait', type: 'figure', group: 'identity' }),
    defineField({ name: 'disciplines', title: 'Disciplines', description: 'Barre sous le header : trois intitulés courts.', type: 'array', group: 'identity', of: [defineArrayMember({ type: 'localeString' })], validation: (r) => r.max(4) }),
    defineField({ name: 'city', title: 'Ville', type: 'string', group: 'identity', initialValue: 'Paris' }),
    defineField({ name: 'timeZone', title: 'Fuseau horaire', description: 'Pour l’horloge (format IANA).', type: 'string', group: 'identity', initialValue: 'Europe/Paris' }),
    defineField({ name: 'email', title: 'Adresse de contact', type: 'string', group: 'identity', validation: (r) => r.required().email() }),
    defineField({ name: 'socials', title: 'Réseaux', type: 'array', group: 'identity', of: [defineArrayMember({ type: 'socialLink' })] }),
    defineField({ name: 'bookingUrl', title: 'Prise de rendez-vous', description: 'Adresse de réservation d’un appel (Cal.com…) : bouton « Réserver un appel » du pied de page.', type: 'url', group: 'identity' }),
    defineField({ name: 'cta', title: 'Appel à l’action', description: 'Bouton du header, du Dock et du menu : « Parlons-en ».', type: 'link', group: 'identity' }),

    defineField({ name: 'availabilityStatus', title: 'Statut', type: 'string', group: 'availability', options: { list: AVAILABILITY, layout: 'radio' }, initialValue: 'available' }),
    defineField({ name: 'availabilityLabel', title: 'Libellé', type: 'localeString', group: 'availability' }),
    defineField({ name: 'availabilityDetail', title: 'Précision', description: '« dès janvier », « 2 jours par semaine ».', type: 'localeString', group: 'availability' }),

    defineField({
      name: 'projectsHeader',
      title: 'En-tête de la page Projets',
      description: 'Sans titre : « Six projets, une même exigence. », d’après le nombre de projets.',
      type: 'object',
      group: 'projects',
      fields: [
        defineField({ name: 'label', title: 'Étiquette', type: 'localeString' }),
        defineField({ name: 'title', title: 'Titre', type: 'localeString' }),
        defineField({ name: 'description', title: 'Chapeau', type: 'localeText' }),
      ],
    }),
    defineField({
      name: 'projectsContact',
      title: 'Appel de fin de la page Projets',
      type: 'object',
      group: 'projects',
      fields: [
        defineField({ name: 'label', title: 'Étiquette', type: 'localeString' }),
        defineField({ name: 'title', title: 'Titre', type: 'localeString' }),
        defineField({ name: 'note', title: 'Note', type: 'localeString' }),
      ],
    }),
    defineField({
      name: 'clients',
      title: 'Logos clients',
      type: 'array',
      group: 'home',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'client',
          fields: [
            defineField({ name: 'name', title: 'Nom', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'logo', title: 'Logo', description: 'SVG monochrome.', type: 'image', options: { accept: 'image/svg+xml' }, validation: (r) => r.required() }),
          ],
          preview: { select: { title: 'name', media: 'logo' } },
        }),
      ],
    }),

    defineField({ name: 'footerDescription', title: 'Phrase du pied de page', type: 'localeText', group: 'footer' }),
    defineField({
      name: 'footerColumns',
      title: 'Colonnes de liens',
      type: 'array',
      group: 'footer',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'footerColumn',
          fields: [
            defineField({ name: 'title', title: 'Titre', type: 'localeString', validation: (r) => r.required() }),
            defineField({ name: 'links', title: 'Liens', type: 'array', of: [defineArrayMember({ type: 'link' })] }),
          ],
          preview: { select: { title: 'title.fr' } },
        }),
      ],
      validation: (r) => r.max(4),
    }),

    defineField({ name: 'seo', title: 'Référencement par défaut', type: 'seo', group: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Réglages du site' }) },
});
