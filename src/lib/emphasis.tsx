import { Fragment, type ReactNode } from 'react';

/**
 * Mot en relief saisi dans Sanity entre astérisques (« Des produits *clairs.* ») → `<em>` du gabarit.
 * Sans astérisques, le texte reste tel quel.
 */
export function emphasis(text: string | null | undefined): ReactNode {
  if (!text) return text ?? undefined;
  const parts = text.split(/\*([^*]+)\*/);
  if (parts.length === 1) return text;
  return parts.map((part, i) => (i % 2 ? <em key={i}>{part}</em> : <Fragment key={i}>{part}</Fragment>));
}

/** Le même texte, sans les astérisques (titres de section, libellés). */
export function plain(text: string | null | undefined): string {
  return (text ?? '').replace(/\*([^*]+)\*/g, '$1');
}

/** Valeur stable tirée d'un libellé (choix du formulaire de contact) : « Un produit » → « un-produit ». */
export function slug(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
