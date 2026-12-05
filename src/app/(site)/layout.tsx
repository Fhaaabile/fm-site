import '@fhaaabile/fm-design-system/fonts.css';
import '@fhaaabile/fm-design-system/styles.css';
import './site.css';
import type { ReactNode } from 'react';
import { draftMode } from 'next/headers';
import { VisualEditing } from 'next-sanity/visual-editing';
import { DraftModeTools } from '@/components/DraftModeTools';
import { SiteFrame } from '@/components/SiteFrame';
import { isSettings } from '@/sanity/clean';
import { SanityLive, load } from '@/sanity/live';
import { settingsQuery } from '@/sanity/queries';
import type { SettingsQueryResult } from '@/sanity/sanity.types';

/**
 * Filet de sécurité : chaque page se reconstruit au plus tard toutes les 5 minutes, même si la mise à jour en direct
 * rate un changement (page construite sur un contenu vide, connexion coupée).
 */
export const revalidate = 300;

/**
 * Pages du site : fournisseurs du design system (gabarit SiteProviders), réglages lus dans Sanity, mise à jour en direct
 * des contenus publiés et, en mode brouillon : repères cliquables sur chaque texte dans l'Aperçu du studio, notification
 * « Aperçu des brouillons » ailleurs (DraftModeTools).
 */
export default async function SiteLayout({ children }: { children: ReactNode }) {
  const data = await load<SettingsQueryResult>(settingsQuery, { locale: 'fr' });
  const { isEnabled: draft } = await draftMode();
  return (
    <>
      <SiteFrame settings={isSettings(data) ? data : null}>
        {children}
        {draft && (
          <DraftModeTools>
            <VisualEditing />
          </DraftModeTools>
        )}
      </SiteFrame>
      <SanityLive />
    </>
  );
}
