'use client';

import { Avatar, ProjectsTemplate } from '@fhaaabile/fm-design-system';
import { useChrome, useDisciplineBar, useSettings, SiteFooter } from '@/components/SiteFrame';
import { clean, list } from '@/sanity/clean';
import type { ProjectsQueryResult } from '@/sanity/sanity.types';
import { toCard } from './project-card';

/** Écrit un nombre en toutes lettres jusqu'à douze, comme dans le titre de la page. */
const WORDS = ['Aucun', 'Un', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf', 'Dix', 'Onze', 'Douze'];

const FAMILIES = [
  { value: 'discipline', label: 'Discipline' },
  { value: 'type', label: 'Type' },
  { value: 'sector', label: 'Secteur' },
];

/**
 * Page Projets (gabarit `ProjectsTemplate` du design system, D-127), remplie par Sanity : projet à la une en héros, tous
 * les projets filtrables par familles de catégories (filtres gardés dans l'adresse), appel de fin.
 */
export function ProjectsView({ data }: { data: ProjectsQueryResult }) {
  const settings = useSettings();
  const disciplineBar = useDisciplineBar();
  const chrome = useChrome({ currentHref: '/projets', header: { ctaVisibility: 'always' }, dock: { back: { label: 'Retour à l’accueil', href: '/' }, revealAt: '.fm-project-index__sentinel' } });
  const projects = list(data?.projects);
  const categories = list(data?.categories);
  const featured = projects.find((p) => p.featured) ?? projects[0];
  const count = projects.length;
  const email = clean(settings?.email) ?? 'hello@fabienmichaud.com';
  const featuredCard = featured && toCard(featured);

  // Filtres : disciplines et supports d'abord, secteurs ensuite ; familles d'après la catégorie (« ou » dans une famille).
  const rank = (family: string | null) => {
    const i = FAMILIES.findIndex((f) => f.value === clean(family));
    return i < 0 ? FAMILIES.length : i;
  };
  const used = new Set(projects.flatMap((p) => list(p.categories).map((c) => clean(c.label))));
  const ordered = categories.filter((c) => used.has(clean(c.label))).sort((a, b) => rank(a.family) - rank(b.family));
  const groups = FAMILIES.map((f) => ({ label: f.label, options: ordered.filter((c) => clean(c.family) === f.value).map((c) => c.label) })).filter((g) => g.options.length > 0);

  return (
    <ProjectsTemplate
      chrome={chrome}
      footer={<SiteFooter />}
      cursor={{ src: '/cursor.svg', width: 36, hotspot: [6, 4] }}
      featured={
        featured && featuredCard?.cover.src
          ? { title: featured.title, href: featuredCard.href, cover: featuredCard.cover, intro: featured.intro ?? undefined, client: featuredCard.client, year: featuredCard.year, categories: featuredCard.categories, clientLogo: featured.client ? <Avatar name={featured.client} size="m" shape="rounded" tone="accent" decorative /> : undefined }
          : undefined
      }
      header={{
        label: settings?.projectsHeader?.label ?? 'Projets',
        title: settings?.projectsHeader?.title ?? (count === 0 ? 'Les projets arrivent bientôt.' : `${count <= 12 ? WORDS[count] : count} projet${count > 1 ? 's' : ''}, une même exigence.`),
        description: settings?.projectsHeader?.description ?? 'Produits, systèmes et marques : filtrez par étiquette pour aller à ce qui vous intéresse.',
      }}
      index={{
        projects: projects.map((p, i) => ({ id: clean(p.slug), ...toCard(p), loading: i < 6 ? 'eager' : 'lazy', flag: featured && p.slug === featured.slug ? 'À la une' : undefined })),
        filters: ordered.map((c) => c.label),
        groups: groups.length > 1 ? groups : undefined,
        groupMode: 'click',
        urlParam: 'tag',
        stickyBar: true,
        views: true,
        viewParam: 'vue',
      }}
      contact={settings?.projectsContact?.title ? { label: settings.projectsContact.label ?? 'La suite', title: settings.projectsContact.title, action: { label: email, href: `mailto:${email}` }, note: settings.projectsContact.note ?? undefined } : undefined}
      disciplineBar={disciplineBar}
    />
  );
}
