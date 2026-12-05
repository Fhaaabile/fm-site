import { defineLocations, type PresentationPluginOptions } from 'sanity/presentation';

/** Où chaque document apparaît sur le site : l'outil Aperçu propose ces pages à côté du formulaire. */
export const resolve: PresentationPluginOptions['resolve'] = {
  mainDocuments: [
    { route: '/', filter: `_id == "home"` },
    { route: '/projets/:slug', filter: `_type == "project" && slug.current == $slug` },
    { route: '/services', filter: `_id == "servicesPage"` },
    { route: '/a-propos', filter: `_id == "aboutPage"` },
    { route: '/lab', filter: `_id == "labPage"` },
    { route: '/contact', filter: `_id == "contactPage"` },
  ],
  locations: {
    home: defineLocations({ message: 'Contenu de l’accueil.', locations: [{ title: 'Accueil', href: '/' }] }),
    settings: defineLocations({
      message: 'Réglages communs à toutes les pages.',
      locations: [
        { title: 'Accueil', href: '/' },
        { title: 'Projets', href: '/projets' },
      ],
    }),
    project: defineLocations({
      select: { title: 'title.fr', slug: 'slug.current' },
      resolve: (doc) => ({
        locations: [
          ...(doc?.slug ? [{ title: doc.title || 'Projet', href: `/projets/${doc.slug}` }] : []),
          { title: 'Projets', href: '/projets' },
          { title: 'Accueil', href: '/' },
        ],
      }),
    }),
    category: defineLocations({ locations: [{ title: 'Projets', href: '/projets' }] }),
    service: defineLocations({ locations: [{ title: 'Accueil', href: '/' }] }),
    testimonial: defineLocations({ locations: [{ title: 'Accueil', href: '/' }] }),
    lab: defineLocations({ locations: [{ title: 'Lab', href: '/lab' }, { title: 'Accueil', href: '/' }] }),
    servicesPage: defineLocations({ message: 'Contenu de la page Services.', locations: [{ title: 'Services', href: '/services' }] }),
    aboutPage: defineLocations({ message: 'Contenu de la page À propos.', locations: [{ title: 'À propos', href: '/a-propos' }] }),
    labPage: defineLocations({ message: 'Contenu de la page Lab.', locations: [{ title: 'Lab', href: '/lab' }] }),
    contactPage: defineLocations({ message: 'Contenu de la page Contact.', locations: [{ title: 'Contact', href: '/contact' }] }),
    faq: defineLocations({ locations: [{ title: 'Contact', href: '/contact' }] }),
  },
};
