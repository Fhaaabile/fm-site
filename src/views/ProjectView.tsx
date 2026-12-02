'use client';

import { PortableText, type PortableTextComponents } from 'next-sanity';
import { Avatar, KeyFigures, MiniBarChart, ProjectBrief, ProjectMedia, ProjectTemplate, TOOL_LOGOS, type ToolName } from '@fhaaabile/fm-design-system';
import { useChrome, useDisciplineBar, SiteFooter } from '@/components/SiteFrame';
import { clean, img, list } from '@/sanity/clean';
import type { ProjectQueryResult } from '@/sanity/sanity.types';
import { toCategories } from './project-card';

type Project = NonNullable<ProjectQueryResult>;

/** Texte riche d'un chapitre : paragraphes, intertitres, listes, citations et liens, dans la typographie des chapitres. */
const RICH_TEXT: PortableTextComponents = {
  block: {
    h3: ({ children }) => <h3 className="fm-text-heading-s">{children}</h3>,
    blockquote: ({ children }) => <blockquote className="fm-case-quote">{children}</blockquote>,
  },
  marks: {
    link: ({ value, children }) => {
      const href = clean((value as { href?: string } | undefined)?.href) ?? '#';
      const external = /^https?:/.test(href);
      return (
        <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
          {children}
        </a>
      );
    },
  },
};

/** Environ 200 mots par minute, chapitres et introduction compris. */
function readingTime(project: Project) {
  const words = [project.intro ?? '', ...list(project.chapters).flatMap((c) => [c.title, ...list(c.body).flatMap((b) => list(b.children).map((s) => s.text ?? ''))])]
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min de lecture`;
}

function toolTag(name: string) {
  const key = clean(name).toLowerCase().replace(/\s+/g, '') as ToolName;
  return key in TOOL_LOGOS ? { label: name, logo: key } : name;
}

/**
 * Étude de cas (gabarit `ProjectTemplate` du design system, D-127), remplie par Sanity : héros épinglé, chiffres clés,
 * sommaire et chapitres, témoignage, projets voisins. Même page que la story Pages/Project.
 */
export function ProjectView({ project }: { project: Project }) {
  const categories = toCategories(project.categories);
  const skills = list(project.skills);
  const tools = list(project.tools);
  const figures = list(project.figures).map((f) => ({ value: clean(f.value), label: f.label, description: f.description ?? undefined }));
  const year = clean(project.year);
  const meta = [...(year ? [{ label: 'Année', value: year }] : []), ...(project.client ? [{ label: 'Client', value: project.client }] : []), ...list(project.meta)];
  const live = clean(project.liveLink?.href);
  const thumbnail = img(project.thumbnail, project.title);
  const mark = project.client ? <Avatar name={project.client} size="s" shape="rounded" tone="accent" decorative /> : undefined;
  const [titleMain, titleSub] = project.title.split(' — ');
  const prev = project.pagination?.previous;
  const next = project.pagination?.next;

  const chrome = useChrome({
    currentHref: '/projets',
    header: {
      backLink: { label: 'Retour aux projets', href: '/projets' },
      ctaVisibility: 'always',
      contextBrand: mark ? { target: '.fm-page__case', mark, title: titleSub ?? titleMain ?? project.title, subtitle: project.client ?? undefined } : undefined,
    },
    dock: {
      revealAt: '.fm-page__case',
      contextLogo: true,
      back: { label: 'Retour aux projets', href: '/projets' },
      info: { label: 'Infos du projet', content: <ProjectBrief title={project.title} mark={mark} intro={project.intro ?? undefined} meta={meta} categories={categories} badges={skills} /> },
    },
  });
  const disciplineBar = useDisciplineBar();

  const tagGroups = [
    categories.length && { title: 'Type', collapsible: true, defaultOpen: true, tags: categories },
    skills.length && { title: 'Compétences', collapsible: true, tags: skills },
    tools.length && { title: 'Outils', collapsible: true, tags: tools.map(toolTag) },
  ].filter((g): g is Exclude<typeof g, 0> => Boolean(g));

  const chapters = list(project.chapters).map((c, i) => {
    const media = list(c.media).map((m, k) => {
      const image = img(m.image, '');
      const video = clean(m.video?.src);
      return (
        <ProjectMedia
          key={k}
          loading={i === 0 ? 'eager' : 'lazy'}
          ratio={clean(m.ratio) ?? '16 / 9'}
          framed={m.framed ?? false}
          scrollZoom={m.scrollZoom ?? false}
          caption={m.caption ?? undefined}
          image={image && { src: image.src, alt: image.alt ?? '' }}
          video={video ? { src: video, poster: clean(m.video?.poster) ?? undefined, label: m.video?.label ?? '' } : undefined}
        />
      );
    });
    const chapterFigures = list(c.figures).map((f) => ({ value: clean(f.value), label: f.label, description: f.description ?? undefined }));
    const unit = clean(c.chart?.unit);
    const chartData = list(c.chart?.points).map((p) => ({ label: p.label, value: p.value ?? 0 }));
    return {
      id: `chapitre-${i + 1}`,
      index: String(i + 1).padStart(2, '0'),
      label: c.label,
      title: c.title,
      media: media.length > 1 ? <div className="site-case-media">{media}</div> : media[0],
      children: (
        <>
          {i === 0 && project.intro && <p className="fm-case-lead">{project.intro}</p>}
          {c.body && <PortableText value={c.body} components={RICH_TEXT} />}
          {chapterFigures.length > 0 && <KeyFigures columns={chapterFigures.length >= 4 ? 4 : chapterFigures.length === 3 ? 3 : 2} figures={chapterFigures} />}
          {c.chart && chartData.length > 1 && (
            <MiniBarChart title={c.chart.title} data={chartData} format={(v) => `${v.toLocaleString('fr-FR')}${unit ? ` ${unit}` : ''}`} />
          )}
        </>
      ),
    };
  });

  return (
    <ProjectTemplate
      chrome={chrome}
      footer={<SiteFooter />}
      hero={{
        title: project.title,
        cover: clean(project.heroCover) ? { src: clean(project.heroCover)! } : undefined,
        thumbnail: thumbnail && live ? { src: thumbnail.src, alt: thumbnail.alt ?? project.title } : undefined,
        liveLink: live ? { label: project.liveLink!.label, href: live } : undefined,
        clientLogo: project.client ? <Avatar name={project.client} size="l" shape="rounded" tone="accent" decorative /> : undefined,
        meta,
        categories,
        role: project.role ?? undefined,
      }}
      figures={figures}
      nav={{ readingTime: readingTime(project), tagGroups }}
      chapters={chapters}
      testimonial={project.testimonial ? { quote: project.testimonial.quote, name: project.testimonial.name, role: project.testimonial.role ?? '', company: project.testimonial.company ?? '', avatar: clean(project.testimonial.avatar) ?? undefined } : undefined}
      pagination={
        prev || next
          ? {
              previous: prev ? { title: prev.title, href: clean(prev.href), cover: img(prev.cover) && { src: img(prev.cover)!.src } } : undefined,
              next: next ? { title: next.title, href: clean(next.href), cover: img(next.cover) && { src: img(next.cover)!.src } } : undefined,
            }
          : undefined
      }
      disciplineBar={disciplineBar}
    />
  );
}
