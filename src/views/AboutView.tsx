'use client';

import { AboutTemplate, type AboutTemplateProps, type AboutTypeWord, type TemplateSectionHeader, type ToolName, type VanityIcon } from '@fhaaabile/fm-design-system';
import { SiteFooter, useChrome } from '@/components/SiteFrame';
import { emphasis } from '@/lib/emphasis';
import { clean, img, list } from '@/sanity/clean';
import type { AboutPageQueryResult } from '@/sanity/sanity.types';

type Header = { label: string | null; title: string | null; description: string | null } | null;
const head = (h: Header, fallback: TemplateSectionHeader): TemplateSectionHeader => ({ label: h?.label ?? fallback.label, title: h?.title ?? fallback.title, description: h?.description ?? fallback.description });

/** Grande phrase du héros typographique : mots, groupes en relief entre astérisques, [portrait] pour le portrait. */
function words(text: string): AboutTypeWord[] {
  return text.split(/(\*[^*]+\*|\[portrait\])/).flatMap((part): AboutTypeWord[] => {
    if (part === '[portrait]') return [{ portrait: true }];
    if (/^\*[^*]+\*$/.test(part)) return [{ em: part.slice(1, -1) }];
    return part.split(/\s+/).filter(Boolean);
  });
}

/**
 * À propos (gabarit `AboutTemplate` du design system, D-130), rempli par Sanity. Même page que la story Pages/About ;
 * une section laissée vide dans le studio ne s'affiche pas.
 */
export function AboutView({ page }: { page: AboutPageQueryResult }) {
  const chrome = useChrome();
  const link = page?.heroLink?.label && clean(page.heroLink.href) ? { label: page.heroLink.label, href: clean(page.heroLink.href) as string } : undefined;
  const portrait = img(page?.portrait, 'Portrait');
  const hero: AboutTemplateProps['hero'] =
    clean(page?.heroVariant) === 'type'
      ? { variant: 'type', words: words(page?.statement ?? ''), portrait, foot: page?.statementFoot ?? undefined, link }
      : { variant: 'stage', name: [page?.firstName ?? '', page?.lastName ?? ''], claim: emphasis(page?.claim), bio: emphasis(page?.bio), link };
  const pathLink = page?.pathLink?.label && clean(page.pathLink.href) ? { label: page.pathLink.label, href: clean(page.pathLink.href) as string } : undefined;
  return (
    <AboutTemplate
      chrome={chrome}
      footer={<SiteFooter />}
      hero={hero}
      path={page?.pathSteps?.length ? { header: head(page.pathHeader, { label: 'Parcours', title: 'Parcours' }), steps: list(page.pathSteps).map((s) => ({ years: s.years, title: s.title, place: s.place ?? undefined, text: s.text ?? undefined })), link: pathLink } : undefined}
      principles={page?.principles?.length ? { header: head(page.principlesHeader, { label: 'Philosophie', title: 'Philosophie' }), items: list(page.principles).map((p) => ({ title: p.title, description: p.description ?? undefined })) } : undefined}
      toolkit={page?.tools?.length || page?.skills?.length ? { header: head(page?.toolkitHeader ?? null, { label: 'Compétences et outils', title: 'Compétences et outils' }), skills: list(page?.skills), tools: list(page?.tools).map((t) => ({ tool: clean(t.tool) as ToolName, description: t.description ?? undefined })) } : undefined}
      side={
        page?.vanities?.length || page?.sideLinks?.length
          ? {
              header: head(page?.sideHeader ?? null, { label: 'À côté', title: 'À côté' }),
              vanities: list(page?.vanities).map((v) => ({ name: v.name, icon: (clean(v.icon) ?? undefined) as VanityIcon | undefined, image: img(v.image, v.name) })),
              links: list(page?.sideLinks).map((l) => ({ title: l.title, description: l.description ?? undefined, href: clean(l.href) })),
            }
          : undefined
      }
    />
  );
}
