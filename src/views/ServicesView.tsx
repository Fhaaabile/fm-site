'use client';

import { ServicesTemplate, type TemplateSectionHeader } from '@fhaaabile/fm-design-system';
import { SiteFooter, useChrome } from '@/components/SiteFrame';
import { emphasis, plain } from '@/lib/emphasis';
import { clean, list } from '@/sanity/clean';
import type { ServicesPageQueryResult } from '@/sanity/sanity.types';

type Header = { label: string | null; title: string | null; description: string | null } | null;
const head = (h: Header, fallback: TemplateSectionHeader): TemplateSectionHeader => ({ label: h?.label ?? fallback.label, title: h?.title ?? fallback.title, description: h?.description ?? fallback.description });

/**
 * Services (gabarit `ServicesTemplate` du design system, D-130), rempli par Sanity. Même page que la story
 * Pages/Services ; une section laissée vide dans le studio ne s'affiche pas.
 */
export function ServicesView({ page }: { page: ServicesPageQueryResult }) {
  const chrome = useChrome();
  let n = 0;
  const families = list(page?.families).map((f) => ({
    id: clean(f.anchor),
    header: { label: f.label, title: plain(f.title), description: f.description ?? undefined },
    splitTitle: emphasis(f.title),
    rows: list(f.offers).map((o) => ({ number: String(++n).padStart(2, '0'), title: o.title, description: o.description ?? '', details: list(o.details) })),
  }));
  return (
    <ServicesTemplate
      chrome={chrome}
      footer={<SiteFooter />}
      title={page?.title ?? 'Services'}
      families={families}
      method={page?.methodSteps?.length ? { header: head(page.methodHeader, { label: 'Méthode', title: 'Méthode' }), steps: list(page.methodSteps).map((s) => ({ label: s.label, description: s.description ?? undefined })) } : undefined}
      formats={page?.formats?.length ? { header: head(page.formatsHeader, { label: 'Formats', title: 'Formats' }), items: list(page.formats).map((f) => ({ eyebrow: f.eyebrow ?? undefined, title: f.title, description: f.description ?? undefined })) } : undefined}
      faq={page?.faq?.length ? { header: head(page.faqHeader, { label: 'Questions', title: 'Questions' }), items: list(page.faq) } : undefined}
      dockLabels={{ methode: page?.methodHeader?.label ?? undefined, formats: page?.formatsHeader?.label ?? undefined, questions: page?.faqHeader?.label ?? undefined }}
    />
  );
}
