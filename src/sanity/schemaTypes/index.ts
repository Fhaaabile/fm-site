import { barChart, chapter, keyFigure, link, seo, socialLink } from './objects/blocks';
import { localeBlocks, localeString, localeText } from './objects/locale';
import { figure, projectMedia, video } from './objects/media';
import { category, faq, lab, service, testimonial } from './documents/collections';
import { project } from './documents/project';
import { home } from './documents/home';
import { aboutPage, contactPage, labPage, servicesPage } from './documents/pages';
import { settings } from './documents/settings';

export const schemaTypes = [
  // Objets
  localeString,
  localeText,
  localeBlocks,
  figure,
  video,
  projectMedia,
  link,
  socialLink,
  keyFigure,
  barChart,
  chapter,
  seo,
  // Documents
  settings,
  home,
  servicesPage,
  aboutPage,
  labPage,
  contactPage,
  project,
  category,
  lab,
  service,
  testimonial,
  faq,
];

/** Documents uniques : pas de création ni de duplication depuis le studio. */
export const SINGLETONS = new Set(['settings', 'home', 'servicesPage', 'aboutPage', 'labPage', 'contactPage']);
