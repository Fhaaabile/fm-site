'use client';

import { ContactTemplate, type ContactBriefAnswers, type TemplateSectionHeader } from '@fhaaabile/fm-design-system';
import { PortableText } from 'next-sanity';
import { SiteFooter, useBasics, useChrome } from '@/components/SiteFrame';
import { emphasis, slug } from '@/lib/emphasis';
import { clean, list } from '@/sanity/clean';
import { FAQ_TOPICS } from '@/sanity/lib/options';
import type { ContactPageQueryResult } from '@/sanity/sanity.types';

type Header = { label: string | null; title: string | null; description: string | null } | null;
const head = (h: Header, fallback: TemplateSectionHeader): TemplateSectionHeader => ({ label: h?.label ?? fallback.label, title: h?.title ?? fallback.title, description: h?.description ?? fallback.description });
const options = (labels: (string | null)[] | null | undefined) => list(labels).map((label) => ({ value: slug(clean(label)), label }));
const euros = (n: number) => `${n.toLocaleString('fr-FR')} €`;

/**
 * Contact (gabarit `ContactTemplate` du design system, D-130), rempli par Sanity. Le brief s'envoie pour l'instant par
 * la messagerie du visiteur (un e-mail prérempli) ; l'envoi direct viendra avec le formulaire du site.
 */
export function ContactView({ data }: { data: ContactPageQueryResult }) {
  const chrome = useChrome();
  const b = useBasics();
  const page = data.page;
  const budget = clean(page?.budget);
  const submit = (a: ContactBriefAnswers) => {
    const body = [`Besoin : ${a.needLabel}`, `Budget : ${euros(a.budget[0])} à ${euros(a.budget[1])}, ${a.whenLabel.toLowerCase()}`, '', a.project, '', `${a.name} · ${a.email}`].join('\n');
    window.location.href = `mailto:${b.email}?subject=${encodeURIComponent(`Projet : ${a.needLabel}`)}&body=${encodeURIComponent(body)}`;
  };
  const faq = list(data.faq);
  const topics = FAQ_TOPICS.filter((t) => faq.some((q) => clean(q.topic) === t.value));
  return (
    <ContactTemplate
      chrome={chrome}
      footer={<SiteFooter title={<>À très vite.</>} />}
      brief={{
        questions: [emphasis(page?.askNeed ?? 'Bonjour. Vous avez *quelque chose* en tête ?'), emphasis(page?.askBudget ?? 'Une *fourchette*, et pour quand ?'), emphasis(page?.askProject ?? 'Racontez-moi *le projet.*'), emphasis(page?.askYou ?? 'Et *vous*, c’est ?')],
        needs: options(page?.needs),
        when: options(page?.when),
        budget: budget?.min != null && budget.max != null ? { min: budget.min, max: budget.max, step: budget.step ?? 1000, initial: [budget.from ?? budget.min, budget.to ?? budget.max] } : undefined,
        aside: {
          availability: { status: b.status, detail: b.detail, children: b.statusLabel },
          timeZone: b.timeZone,
          city: b.city,
          email: b.email,
          booking: b.booking && page?.bookingLabel ? { label: page.bookingLabel, href: b.booking } : undefined,
        },
        onSubmit: submit,
        success: { title: 'Votre message est prêt', description: 'Votre messagerie s’ouvre avec le brief : il ne reste qu’à l’envoyer.' },
      }}
      faq={
        faq.length
          ? {
              header: head(page?.faqHeader ?? null, { label: 'Questions fréquentes', title: 'Questions fréquentes' }),
              topics: topics.length > 1 ? [{ value: 'all', label: 'Tout' }, ...topics.map((t) => ({ value: t.value, label: t.title }))] : undefined,
              items: faq.map((q) => ({ topic: clean(q.topic) ?? '', title: q.question, content: q.answer ? <PortableText value={q.answer} /> : null })),
            }
          : undefined
      }
    />
  );
}
