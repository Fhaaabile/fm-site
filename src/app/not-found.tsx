import '@fhaaabile/fm-design-system/fonts.css';
import '@fhaaabile/fm-design-system/styles.css';
import './(site)/site.css';
import { SiteFrame } from '@/components/SiteFrame';
import { isSettings } from '@/sanity/clean';
import { load } from '@/sanity/live';
import { settingsQuery } from '@/sanity/queries';
import type { SettingsQueryResult } from '@/sanity/sanity.types';
import { NotFoundView } from '@/views/NotFoundView';

/** Page introuvable : rendue hors du groupe `(site)`, elle reprend elle-même les fournisseurs et le décor du site. */
export default async function NotFound() {
  const data = await load<SettingsQueryResult>(settingsQuery, { locale: 'fr' }, { stega: false });
  return (
    <SiteFrame settings={isSettings(data) ? data : null}>
      <NotFoundView />
    </SiteFrame>
  );
}
