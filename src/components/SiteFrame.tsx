'use client';

import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowRight, ArrowUpRight, Briefcase, CalendarBlank, ChatCircleDots, Copy, Desktop, EnvelopeSimple, Flask, House, Moon, PaperPlaneTilt, Sparkle, SquaresFour, Sun, User, ArrowCounterClockwise } from '@phosphor-icons/react';
import {
  Availability,
  Button,
  CITY_PLACES,
  CommandPalette,
  Footer,
  Link,
  MegaMenuContent,
  ProjectCard,
  SiteProviders,
  STICKERS_RESET_EVENT,
  setThemePreference,
  useAssistant,
  useToastOptional,
  type AvailabilityStatus,
  type CommandItem,
  type DisciplineBarProps,
  type SiteChromeProps,
  type SocialNetwork,
} from '@fhaaabile/fm-design-system';
import { CTA, FOOTER_COLUMNS, NAV, SITE } from '@/content/site';
import { picto } from '@/content/icons';
import { clean, img, list, type Settings } from '@/sanity/clean';
import { toCard } from '@/views/project-card';

const SiteContext = createContext<Settings | null>(null);

/** Réglages du site (Sanity), lus par le décor de chaque page. */
export function useSettings(): Settings | null {
  return useContext(SiteContext);
}

/**
 * Forme repliée de l'assistant selon la page, comme dans les pages du design system : rond d'arrivée sur l'accueil
 * (D-089), rien ailleurs (pages projets D-078, Services, À propos, Lab, Contact et 404 D-130).
 */
function assistantCollapsed(pathname: string): 'orb' | 'none' {
  return pathname === '/' ? 'orb' : 'none';
}

/**
 * Fournisseurs du site (gabarit `SiteProviders` du design system, D-127) : langue, apparitions au défilement,
 * assistant, notifications, écran de chargement, palette ⌘K. Les réglages Sanity sont partagés avec les pages.
 */
export function SiteFrame({ settings, children }: { settings: Settings | null; children: ReactNode }) {
  const pathname = usePathname();
  return (
    <SiteContext.Provider value={settings}>
      <SiteProviders assistant={{ mark: 'eyes', collapsed: assistantCollapsed(pathname) }} palette={<SitePalette />}>
        {children}
      </SiteProviders>
    </SiteContext.Provider>
  );
}

export function useBasics() {
  const settings = useSettings();
  return useMemo(() => {
    const email = clean(settings?.email) ?? SITE.email;
    const status = (clean(settings?.availability?.status) ?? 'available') as AvailabilityStatus;
    const statusLabel = settings?.availability?.label ?? (status === 'available' ? 'Disponible' : status === 'limited' ? 'Disponibilité réduite' : 'Indisponible');
    const ctaHref = clean(settings?.cta?.href);
    const socials = list(settings?.socials).flatMap((s) => {
      const network = clean(s.network);
      const href = clean(s.href);
      return network && href ? [{ network: network as SocialNetwork, href }] : [];
    });
    return {
      settings,
      name: settings?.name ?? SITE.name,
      email,
      status,
      statusLabel,
      detail: settings?.availability?.detail ?? undefined,
      cta: settings?.cta?.label && ctaHref ? { label: settings.cta.label, href: ctaHref } : CTA,
      socials,
      disciplines: list(settings?.disciplines),
      timeZone: clean(settings?.timeZone) ?? 'Europe/Paris',
      city: clean(settings?.city) ?? undefined,
      booking: clean(settings?.bookingUrl) ?? undefined,
    };
  }, [settings]);
}

/** Pastille de disponibilité, cliquable vers la page Contact. */
export function useAvailability(href: string | undefined = '/contact') {
  const b = useBasics();
  return (
    <Availability status={b.status} detail={b.detail} href={href}>
      {b.statusLabel}
    </Availability>
  );
}

/** Méga menus de l'en-tête, tirés du contenu : services et offres, projets choisis, Lab. */
function useNav(): SiteChromeProps['nav'] {
  const b = useBasics();
  const menus = b.settings?.menus;
  return useMemo(() => {
    const services = list(menus?.services);
    const offers = list(menus?.offers);
    const projects = list(menus?.projects);
    const lab = list(menus?.lab);
    const count = menus?.projectCount ?? 0;
    const since = clean(menus?.firstYear);
    return NAV.map((item) => {
      if (item.href === '/services' && (services.length || offers.length)) {
        return {
          ...item,
          menu: (
            <MegaMenuContent
              sections={[
                ...(services.length ? [{ title: 'Ce que je fais', links: services.map((s) => ({ href: '/services', icon: picto(clean(s.menuIcon)), label: s.title, description: s.summary ?? undefined })) }] : []),
                ...(offers.length ? [{ title: 'Offres', links: offers.map((o) => ({ href: '/services#offres', label: o.title, description: o.description ?? undefined })) }] : []),
              ]}
              footer={
                <>
                  <span>
                    {b.statusLabel}
                    {b.detail ? ` ${b.detail}` : ''} pour de nouveaux projets.
                  </span>
                  <Link href={b.cta.href} trailingIcon={ArrowRight}>
                    {b.cta.label}
                  </Link>
                </>
              }
            />
          ),
        };
      }
      if (item.href === '/projets' && projects.length) {
        return {
          ...item,
          menu: (
            <MegaMenuContent
              cardsTitle="Projets choisis"
              cards={projects.map((p) => {
                const c = toCard(p);
                return { href: c.href, media: c.cover.src ? { src: c.cover.src } : undefined, eyebrow: [c.categories?.[0]?.label, c.year].filter(Boolean).join(' · '), title: p.client ?? p.title, description: p.summary ?? undefined };
              })}
              footer={
                <>
                  <span>{count > 1 ? `${count} projets${since ? ` depuis ${since}` : ''}.` : ' '}</span>
                  <Link href="/projets" trailingIcon={ArrowRight}>
                    Tous les projets
                  </Link>
                </>
              }
            />
          ),
        };
      }
      if (item.href === '/lab' && lab.length) {
        return {
          ...item,
          menu: <MegaMenuContent sections={[{ title: 'Expérimentations', links: lab.map((l) => ({ href: clean(l.url) ?? '/lab', icon: Flask, label: l.title, description: [l.kind, clean(l.year)].filter(Boolean).join(' · ') })) }]} />,
        };
      }
      return item;
    });
  }, [menus, b]);
}

/**
 * Décor d'une page (gabarit `SiteChrome`, D-127) : en-tête, Dock et menu latéral remplis par les réglages ; la page ajoute
 * ses réglages propres (lien retour, moment d'arrivée du Dock…). Les sections du Dock viennent du gabarit.
 */
export function useChrome({ currentHref, header, dock }: Pick<SiteChromeProps, 'currentHref' | 'header' | 'dock'> = {}): Omit<SiteChromeProps, 'sections'> {
  const pathname = usePathname();
  const b = useBasics();
  const nav = useNav();
  const availability = useAvailability();
  const lead = list(b.settings?.menus?.projects)[0];
  const current = currentHref ?? (pathname === '/' ? '/' : NAV.find((n) => pathname === n.href || pathname.startsWith(`${n.href}/`))?.href);
  return {
    nav,
    cta: b.cta,
    homeHref: '/',
    currentHref: current,
    header,
    dock: { homeHref: '/', ...dock },
    menu: {
      links: [{ label: 'Accueil', href: '/' }, ...NAV],
      featureDisplay: 'always',
      feature: lead ? <ProjectCard {...toCard(lead)} variant="image" coverRatio="16 / 10" reveal={false} as="h4" /> : undefined,
      availability,
      cta: b.cta,
      email: b.email,
      socials: b.socials,
      clock: { timeZone: b.timeZone, places: CITY_PLACES },
    },
  };
}

/** Barre des disciplines : disciplines, horloge de l'atelier, réseaux, thème. `undefined` sans discipline saisie. */
export function useDisciplineBar(): DisciplineBarProps | undefined {
  const b = useBasics();
  if (!b.disciplines.length) return undefined;
  return { disciplines: b.disciplines, clock: { timeZone: b.timeZone, places: CITY_PLACES }, socials: b.socials };
}

/** Pied de page commun (D-092) : même contenu partout, donc même hauteur. */
export function SiteFooter({ title }: { title?: ReactNode }) {
  const b = useBasics();
  const availability = useAvailability(undefined);
  const settings = b.settings;
  const avatar = img(settings?.avatar);
  const columns = list(settings?.footer?.columns).map((c) => ({ title: c.title, links: list(c.links).map((l) => ({ label: l.label, href: clean(l.href), external: /^https?:/.test(clean(l.href)) })) }));
  return (
    <Footer
      profile={{ name: b.name, role: b.disciplines.length ? b.disciplines : (settings?.role ?? 'Designer produit'), avatarSrc: avatar?.src, link: { label: 'À propos de moi', href: '/a-propos' } }}
      availability={availability}
      cta={{ label: 'Écrire un e-mail', href: `mailto:${b.email}`, ring: 'Écrire un e-mail' }}
      actions={
        b.booking ? (
          <Button variant="secondary" shape="rounded" lift textRoll trailingIcon={CalendarBlank} href={b.booking}>
            Réserver un appel
          </Button>
        ) : undefined
      }
      title={
        title ?? (
          <>
            Parlons<em>-en.</em>
          </>
        )
      }
      description={settings?.footer?.description ?? 'Une idée de produit ou un problème complexe ? Donnons-lui une forme claire, utile et agréable à utiliser.'}
      email={b.email}
      columns={columns.length ? columns : FOOTER_COLUMNS}
      copyright={`© ${b.name}`}
      logoSlot
    />
  );
}

/** Palette de commandes (⌘K) : pages, projets, actions. Rendue dans les fournisseurs : elle lit l'assistant et les notifications. */
function SitePalette() {
  const b = useBasics();
  const assistant = useAssistant();
  const toasts = useToastOptional();
  const projects = list(b.settings?.menus?.projects);
  const items = useMemo<CommandItem[]>(
    () => [
      { id: 'home', group: 'Pages', label: 'Accueil', icon: House, href: '/', keywords: ['home', 'haut'] },
      { id: 'services', group: 'Pages', label: 'Services', icon: SquaresFour, href: '/services', keywords: ['offre', 'design produit'] },
      { id: 'work', group: 'Pages', label: 'Projets', icon: Briefcase, href: '/projets', keywords: ['work', 'portfolio', 'réalisations'] },
      { id: 'lab', group: 'Pages', label: 'Lab', icon: Flask, href: '/lab', keywords: ['expérimentations', 'perso'] },
      { id: 'about', group: 'Pages', label: 'À propos', icon: User, href: '/a-propos', keywords: ['about', 'parcours', 'bio'] },
      { id: 'contact', group: 'Pages', label: 'Contact', icon: EnvelopeSimple, href: '/contact', keywords: ['écrire', 'mail'] },
      ...projects.map((p) => {
        const c = toCard(p);
        return { id: c.href, group: 'Projets', label: p.title, hint: [c.categories?.[0]?.label, c.year].filter(Boolean).join(' · '), href: c.href, keywords: p.client ? [p.client] : [] };
      }),
      { id: 'assistant', group: 'Actions', label: 'Ouvrir l’assistant', icon: Sparkle, keywords: ['ia', 'question', 'chat'], onSelect: () => assistant?.openAssistant('modal') },
      {
        id: 'copy',
        group: 'Actions',
        label: 'Copier l’adresse e-mail',
        icon: Copy,
        hint: b.email,
        keywords: ['email', 'contact'],
        onSelect: () => {
          void navigator.clipboard?.writeText(b.email).catch(() => {});
          toasts?.toast({ tone: 'success', title: 'Adresse copiée' });
        },
      },
      { id: 'mail', group: 'Actions', label: `Écrire à ${b.name.split(' ')[0]}`, icon: PaperPlaneTilt, href: `mailto:${b.email}`, keywords: ['contact', 'projet'] },
      ...(b.booking ? [{ id: 'call', group: 'Actions', label: 'Réserver un appel', icon: ArrowUpRight, href: b.booking, keywords: ['rendez-vous', 'appel'] }] : []),
      { id: 'dark', group: 'Actions', label: 'Thème sombre', icon: Moon, keywords: ['dark', 'apparence'], onSelect: () => setThemePreference('dark') },
      { id: 'light', group: 'Actions', label: 'Thème clair', icon: Sun, keywords: ['light', 'apparence'], onSelect: () => setThemePreference('light') },
      { id: 'system', group: 'Actions', label: 'Thème du système', icon: Desktop, keywords: ['auto', 'apparence'], onSelect: () => setThemePreference('system') },
      { id: 'stickers', group: 'Actions', label: 'Remettre les autocollants en place', icon: ArrowCounterClockwise, keywords: ['stickers', 'reset'], onSelect: () => window.dispatchEvent(new CustomEvent(STICKERS_RESET_EVENT)) },
      { id: 'chat', group: 'Actions', label: 'Poser une question', icon: ChatCircleDots, href: '/#assistant', keywords: ['assistant', 'question'] },
    ],
    [b, assistant, toasts, projects],
  );
  return <CommandPalette items={items} />;
}
