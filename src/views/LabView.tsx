'use client';

import { LabTemplate } from '@fhaaabile/fm-design-system';
import { SiteFooter, useChrome } from '@/components/SiteFrame';
import { clean, img, list } from '@/sanity/clean';
import { LAB_CATEGORIES } from '@/sanity/lib/options';
import type { LabPageQueryResult } from '@/sanity/sanity.types';

/**
 * Lab (gabarit `LabTemplate` du design system, D-130), rempli par Sanity : les documents « Lab », dans leur ordre. Les
 * filtres suivent les types présents (« Tout » en premier).
 */
export function LabView({ data }: { data: LabPageQueryResult }) {
  const chrome = useChrome();
  const experiments = list(data.experiments).map((x) => {
    const url = clean(x.url);
    const cover = img(x.cover, x.title);
    return {
      kind: clean(x.category) ?? 'other',
      note: x.note ?? undefined,
      title: x.title,
      href: url ?? `#${x.id}`,
      cover: cover ?? { src: '', alt: x.title },
      categories: x.tag ? [{ label: x.tag }] : [],
      year: clean(x.year) ?? undefined,
      client: 'Lab',
      coverRatio: clean(x.ratio) ?? '4 / 3',
      cursorLabel: 'Voir l’expérience',
    };
  });
  const kinds = new Set(experiments.map((x) => x.kind));
  const filters = [{ value: 'all', label: 'Tout' }, ...LAB_CATEGORIES.filter((c) => kinds.has(c.value)).map((c) => ({ value: c.value, label: c.title }))];
  return <LabTemplate chrome={chrome} footer={<SiteFooter />} title={data.page?.title ?? 'Lab'} intro={data.page?.intro ?? undefined} filters={filters} experiments={experiments} />;
}
