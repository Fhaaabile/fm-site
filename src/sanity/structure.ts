// Barre latérale du studio : les réglages et les pages d'abord (documents uniques), puis le contenu dans l'ordre des pages.
import { CogIcon } from '@sanity/icons/Cog';
import { HomeIcon } from '@sanity/icons/Home';
import type { StructureResolver } from 'sanity/structure';
import { HOME_ID } from './schemaTypes/documents/home';
import { ABOUT_PAGE_ID, CONTACT_PAGE_ID, LAB_PAGE_ID, SERVICES_PAGE_ID } from './schemaTypes/documents/pages';
import { SETTINGS_ID } from './schemaTypes/documents/settings';

const ordered = (S: Parameters<StructureResolver>[0], type: string, title: string) =>
  S.documentTypeListItem(type).title(title).child(S.documentTypeList(type).title(title).defaultOrdering([{ field: 'order', direction: 'asc' }]));

const single = (S: Parameters<StructureResolver>[0], type: string, id: string, title: string) =>
  S.documentTypeListItem(type).id(id).title(title).child(S.document().schemaType(type).documentId(id).title(title));

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Contenu')
    .items([
      S.listItem().title('Réglages du site').icon(CogIcon).id(SETTINGS_ID).child(S.document().schemaType('settings').documentId(SETTINGS_ID).title('Réglages du site')),
      S.listItem().title('Accueil').icon(HomeIcon).id(HOME_ID).child(S.document().schemaType('home').documentId(HOME_ID).title('Accueil')),
      single(S, 'servicesPage', SERVICES_PAGE_ID, 'Page Services'),
      single(S, 'aboutPage', ABOUT_PAGE_ID, 'Page À propos'),
      single(S, 'labPage', LAB_PAGE_ID, 'Page Lab'),
      single(S, 'contactPage', CONTACT_PAGE_ID, 'Page Contact'),
      S.divider(),
      ordered(S, 'project', 'Projets'),
      ordered(S, 'lab', 'Lab'),
      ordered(S, 'service', 'Services'),
      ordered(S, 'testimonial', 'Témoignages'),
      ordered(S, 'faq', 'Questions fréquentes'),
      S.divider(),
      ordered(S, 'category', 'Catégories de projets'),
    ]);
