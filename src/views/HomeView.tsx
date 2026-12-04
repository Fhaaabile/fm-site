'use client';

import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react';
import {
  AnimatedIcon,
  Button,
  Card,
  CursorCrosshair,
  FeatureIllustration,
  HomeTemplate,
  MediaStage,
  ProjectCard,
  ProjectMedia,
  Statement,
  StatementMark,
  StatementMedia,
  TextReveal,
  TextRotator,
  TexturedIllustration,
  type AnimatedIconName,
  type CardTone,
  type FeatureIllustrationName,
  type HomeTemplateProps,
  type StickerItem,
  type TemplateSectionHeader,
  type TexturedSceneName,
  type ToolName,
} from '@fhaaabile/fm-design-system';
import { useAvailability, useChrome, useDisciplineBar, useSettings, SiteFooter } from '@/components/SiteFrame';
import { picto } from '@/content/icons';
import { clean, img, list, type Home } from '@/sanity/clean';
import { toCard } from './project-card';

type Header = { label: string | null; title: string | null; description: string | null } | null;

/** En-tête de section saisi dans Sanity ; sans titre, la section prend le titre par défaut. */
function header(h: Header, fallback: TemplateSectionHeader): TemplateSectionHeader {
  return { label: h?.label ?? fallback.label, title: h?.title ?? fallback.title, description: h?.description ?? fallback.description };
}

/** Curseur de la marque sur les grilles de projets et le Lab (flèche citron). */
const CURSOR = { src: '/cursor.svg', width: 36, hotspot: [6, 4] as [number, number] };

/**
 * Accueil (gabarit `HomeTemplate` du design system, D-127), rempli par Sanity. Même page que la story Pages/Home ; une
 * section laissée vide dans le studio ne s'affiche pas.
 */
export function HomeView({ home }: { home: Home | null }) {
  const settings = useSettings();
  const availability = useAvailability('#contact');
  const disciplineBar = useDisciplineBar();
  const chrome = useChrome({ currentHref: '/', header: { ctaRelay: '[data-fm-cta="hero"]' }, dock: { revealAt: '[data-fm-dock-anchor]', revealEdge: 'middle' } });
  const cta = chrome.cta;
  const email = clean(settings?.email) ?? 'hello@fabienmichaud.com';

  const projects = list(home?.projects).length ? list(home?.projects) : list(home?.latest);
  const words = list(home?.words);
  const heroMedia = img(home?.heroMedia) ?? img(projects[0]?.cover);
  const clients = list(settings?.clients).map((c) => ({ name: c.name, logo: clean(c.logo) ? <img src={clean(c.logo)!} alt="" /> : undefined }));

  // Phrase d'intro : les surlignages et les images éclosent dans l'ordre de la phrase. Une espace sépare deux morceaux,
  // sauf devant une ponctuation (« clairs, des systèmes »).
  let marks = 0;
  let medias = 0;
  const statementParts: ReactNode[] = [];
  for (const part of list(home?.statement)) {
    const text = part.text?.trim();
    let node: ReactNode = null;
    if (part._type === 'statementText' && text) node = text;
    else if (part._type === 'statementMark' && text)
      node = (
        <StatementMark key={part._key} tone={(clean(part.tone) ?? 'lime') as Exclude<CardTone, 'ink'>} order={marks++}>
          {text}
        </StatementMark>
      );
    else if (part._type === 'statementMedia' && img(part.image)) node = <StatementMedia key={part._key} src={img(part.image)!.src} shape={clean(part.shape) === 'circle' ? 'circle' : undefined} rotate={part.rotate ?? undefined} order={medias++} />;
    if (node == null) continue;
    const glued = part._type === 'statementText' && /^[,.;:!?…)]/.test(text ?? '');
    if (statementParts.length && !glued) statementParts.push(' ');
    statementParts.push(typeof node === 'string' ? <span key={part._key}>{node}</span> : node);
  }

  const lab = list(home?.lab);
  const notes = list(home?.labNotes);
  const labItems = lab.flatMap((item, i) => {
    const image = img(item.media?.image, item.title);
    const ratio = clean(item.media?.ratio) ?? ['4 / 5', '1 / 1', '3 / 2'][i % 3];
    const href = clean(item.url);
    const project = image ? (
      <ProjectCard key={`lab-${i}`} title={item.title} href={href ?? '/lab'} cover={image} coverRatio={ratio} year={clean(item.year) ?? undefined} categories={item.kind ? [{ label: item.kind }] : undefined} cursorLabel="Voir le projet" loading="lazy" revealEffect={i === 0 ? 'rise' : undefined} revealDelay={i === 0 ? undefined : i * 2 + 1} />
    ) : (
      <ProjectMedia key={`lab-${i}`} ratio={ratio} caption={item.title} />
    );
    const note = notes[i];
    const noteCard = note ? (
      note.tone ? (
        <Card key={`note-${i}`} tone={clean(note.tone) as CardTone} revealDelay={i * 2 + 2} eyebrow={note.eyebrow ?? undefined} title={note.title} description={note.description ?? undefined} href={clean(note.href) ?? undefined} />
      ) : (
        <Card key={`note-${i}`} variant="feature" fill="gradient" revealDelay={i * 2 + 1} title={note.title} description={note.description ?? undefined} media={note.illustration ? <FeatureIllustration name={clean(note.illustration) as FeatureIllustrationName} /> : undefined} />
      )
    ) : null;
    return noteCard ? [project, noteCard] : [project];
  });

  const about = home?.about;
  const portrait = img(about?.portrait, settings?.name ?? '');
  const hasAbout = Boolean(about?.statement || about?.bio || portrait);
  const contactHref = clean(home?.contact?.action?.href) ?? `mailto:${email}`;

  const stickers: StickerItem[] = list(home?.stickers).flatMap((s) => {
    const image = img(s.image);
    if (!image && !s.label) return [];
    return [
      {
        id: s._key,
        label: s.label ?? undefined,
        caption: s.caption ?? undefined,
        image: image ? { src: image.src, alt: image.alt ?? '' } : undefined,
        shape: (clean(s.shape) ?? undefined) as StickerItem['shape'],
        tone: (clean(s.tone) ?? undefined) as StickerItem['tone'],
        icon: picto(clean(s.icon)),
        rotate: s.rotate ?? 0,
        x: s.x ?? 50,
        y: s.y ?? 5,
      },
    ];
  });

  const props: HomeTemplateProps = {
    chrome,
    footer: <SiteFooter />,
    cursor: CURSOR,
    hero: {
      glow: 'sweep',
      eyebrow: home?.eyebrow ? { label: home.eyebrow } : undefined,
      status: availability,
      title: home?.title ? (
        <>
          {home.title}
          {words.length > 0 && (
            <>
              {' '}
              <em>
                <TextRotator words={words} />
              </em>
            </>
          )}
        </>
      ) : (
        'Des produits clairs, des marques qui se retiennent.'
      ),
      description: home?.intro ?? undefined,
      actions: (
        <>
          {projects.length > 0 && (
            <Button lift textRoll variant="secondary" trailingIcon={ArrowRight} href="#projets">
              Voir les projets
            </Button>
          )}
          {/* Appel rond (D-084) : celui de l'en-tête prend le relais quand celui-ci sort de l'écran. */}
          <Button lift magnetic textRoll trailingIcon={ArrowUpRight} href={cta.href} data-fm-cta="hero">
            {cta.label}
          </Button>
        </>
      ),
      media: heroMedia ? (
        <div style={{ position: 'relative', height: '100%', borderRadius: 'var(--fm-radius-lg)' }}>
          <MediaStage image={{ src: heroMedia.src, alt: '' }} caption={home?.heroCaption ?? undefined} />
          <CursorCrosshair />
        </div>
      ) : undefined,
    },
    disciplineBar,
    clients: clients.length ? { items: clients } : undefined,
    statement: statementParts.length ? (
      <Statement className="fm-page__intro" align="center">
        {statementParts}
      </Statement>
    ) : undefined,
    services: list(home?.services).length
      ? {
          header: header(home?.servicesHeader ?? null, { label: 'Services', title: 'La clarté, jusque dans les détails.', description: 'De la première question à la dernière interaction.' }),
          rows: list(home?.services).map((s, i) => {
            const icon = clean(s.icon) as AnimatedIconName | null;
            return {
              key: s.title,
              number: String(i + 1).padStart(2, '0'),
              title: s.title,
              description: s.description,
              details: list(s.details),
              preview: img(s.preview, s.title),
              icon: icon ? <AnimatedIcon name={icon} size="l" host=".fm-service-row" /> : undefined,
            };
          }),
          features: list(home?.features).map((f) => ({ title: f.title, description: f.description ?? undefined, eyebrow: f.eyebrow ?? undefined, media: <FeatureIllustration name={clean(f.illustration) as FeatureIllustrationName} /> })),
          steps: list(home?.steps).map((st) => ({ title: st.title, text: st.text ?? '', tags: list(st.tags), media: <TexturedIllustration name={clean(st.scene) as TexturedSceneName} trigger="mount" boil="always" label="" /> })),
        }
      : undefined,
    offers: list(home?.offers).length
      ? {
          header: header(home?.offersHeader ?? null, { label: 'Offres', title: 'Ce que je livre.', description: undefined }),
          formats: list(home?.offers).map((o) => ({ tone: (clean(o.tone) ?? undefined) as CardTone | undefined, eyebrow: o.eyebrow ?? undefined, title: o.title, description: o.description ?? undefined, href: '#contact', deliverables: list(o.deliverables) })),
        }
      : undefined,
    projects: projects.length
      ? {
          header: header(home?.projectsHeader ?? null, { label: 'Projets choisis', title: 'Quelques projets qui prennent vie.', description: 'Des produits numériques utiles, avec une intention et un parti pris.' }),
          items: projects.map((p) => toCard(p)),
          more: (
            <Button variant="secondary" trailingIcon={ArrowRight} href="/projets">
              Tous les projets
            </Button>
          ),
        }
      : undefined,
    portfolio: list(home?.portfolio).flatMap((p) => {
      const image = img(p.image);
      if (!image) return [];
      const [w, h] = (clean(p.ratio) ?? '').split('/').map((n) => Number(n.trim()));
      return [{ src: image.src, alt: image.alt ?? '', ratio: w && h ? w / h : undefined }];
    }),
    lab: labItems.length ? { header: header(home?.labHeader ?? null, { label: 'Le Lab', title: 'Un peu de place pour explorer.', description: 'Projets personnels, expérimentations et idées à explorer.' }), items: labItems } : undefined,
    skills: list(home?.skillRows).map((row) => list(row).map((item) => ({ label: item.label, tone: (clean(item.tone) ?? undefined) as CardTone | undefined }))),
    convictions: list(home?.manifesto).length
      ? { header: header(home?.convictionsHeader ?? null, { label: 'Convictions', title: 'Ce en quoi je crois.', description: undefined }), items: list(home?.manifesto).map((m) => ({ title: m.title, description: m.description ?? undefined })) }
      : undefined,
    about: hasAbout
      ? {
          profile: {
            label: about?.label ?? 'Derrière les pixels',
            statement: about?.statement ?? '',
            bio: about?.bio ? <TextReveal animateOnMount={false} text={about.bio} /> : undefined,
            tagline: about?.tagline ?? undefined,
            portrait: portrait ? { src: portrait.src, alt: portrait.alt ?? '' } : undefined,
          },
          figures: list(about?.figures).map((f) => ({ value: clean(f.value), label: f.label, description: f.description ?? undefined, media: img(f.media) })),
          clients: clients.length && about?.clients?.title ? { title: about.clients.title, description: about.clients.description ?? undefined, items: clients } : undefined,
          skills: list(about?.skills).length ? { header: header(about?.skillsHeader ?? null, { label: 'Compétences', title: 'Du sens. Puis des pixels.' }), tags: list(about?.skills) } : undefined,
          tools: list(about?.tools).length
            ? { header: header(about?.toolsHeader ?? null, { label: 'Outils', title: 'Ma boîte à outils.' }), tools: list(about?.tools).map((t) => ({ tool: clean(t.tool) as ToolName, description: t.description ?? undefined, variant: t.primary ? ('primary' as const) : undefined })), initialCount: 6 }
            : undefined,
        }
      : undefined,
    testimonials: list(home?.testimonials).length
      ? {
          header: header(home?.testimonialsHeader ?? null, { label: 'Témoignages', title: 'Ils en parlent mieux que moi.', description: 'Quelques mots des équipes avec qui j’ai travaillé.' }),
          items: list(home?.testimonials).map((t) => ({ quote: t.quote, name: t.name, role: t.role ?? '', company: t.company ?? '', avatar: clean(t.avatar) ?? undefined })),
        }
      : undefined,
    assistant: home?.assistantHeader?.title ? { header: header(home.assistantHeader, { label: 'Assistant', title: '' }) } : undefined,
    contact: home?.contact?.title
      ? { label: home.contact.label ?? 'La suite', title: home.contact.title, action: { label: home.contact.action?.label ?? email, href: contactHref }, note: home.contact.note ?? undefined }
      : undefined,
    stickers: stickers.length ? { stickers, storageKey: 'fm-home-stickers-v2' } : undefined,
  };

  return <HomeTemplate {...props} />;
}
