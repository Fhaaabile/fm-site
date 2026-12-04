'use client';

import { ArrowLeft, ArrowRight } from '@phosphor-icons/react';
import { usePathname } from 'next/navigation';
import { Button, NotFound, Page, PageBody, ProjectCard, SiteChrome, TexturedIllustration, useHydrated } from '@fhaaabile/fm-design-system';
import { useChrome, useSettings, SiteFooter } from '@/components/SiteFrame';
import { list } from '@/sanity/clean';
import { toCard } from './project-card';

/** Page 404 dans le décor du site (D-086), comme la story Pages/NotFound : adresse demandée, retours, projets suggérés. */
export function NotFoundView() {
  // L'adresse demandée n'est connue que dans le navigateur (la 404 est construite à l'avance) : affichée après l'hydratation.
  const pathname = usePathname();
  const hydrated = useHydrated();
  const settings = useSettings();
  const chrome = useChrome({ dock: { revealAt: '.fm-not-found__suggestions' } });
  const projects = list(settings?.menus?.projects);
  return (
    <Page id="top">
      <SiteChrome {...chrome} sections={[{ id: 'erreur', label: 'Erreur' }, ...(projects.length ? [{ id: 'suggestions', label: 'Suggestions' }] : [])]} />
      <PageBody>
        <main id="erreur" className="fm-page__main">
          <NotFound
            path={hydrated ? pathname : undefined}
            illustration={<TexturedIllustration name="not-found" label="" />}
            actions={
              <>
                <Button href="/" leadingIcon={ArrowLeft}>
                  Retour à l’accueil
                </Button>
                <Button href="/projets" variant="secondary" trailingIcon={ArrowRight}>
                  Voir les projets
                </Button>
              </>
            }
            suggestions={projects.length ? projects.map((p) => <ProjectCard key={p.slug} {...toCard(p)} />) : undefined}
            suggestionsId="suggestions"
          />
        </main>
        <SiteFooter />
      </PageBody>
    </Page>
  );
}
