'use client';

import type { ReactNode } from 'react';
import { Page, PageBody, PageMain, SectionHeader, SiteChrome } from '@fhaaabile/fm-design-system';
import { useChrome, SiteFooter } from '@/components/SiteFrame';

/**
 * Page encore sans gabarit (Services, À propos, Lab, Contact : lot 2) : le décor commun du site, un titre et le pied de
 * page. Elle sera remplacée par le gabarit de la page correspondante du design system.
 */
export function BasicPage({ label, title, description, children }: { label: string; title: string; description?: string; children?: ReactNode }) {
  const chrome = useChrome();
  return (
    <Page id="top">
      <SiteChrome {...chrome} sections={[{ id: 'top', label }]} />
      <PageBody>
        <PageMain>
          <SectionHeader as="h1" label={label} title={title} description={description} />
          {children}
        </PageMain>
        <SiteFooter />
      </PageBody>
    </Page>
  );
}
