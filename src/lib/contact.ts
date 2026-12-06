// Côté serveur seulement : lit la clé Resend (route /api/contact, page Contact).

/** Le brief tel que le serveur l'accepte : champs bornés, texte seul. */
export interface Brief {
  needLabel: string;
  budget: [number, number];
  whenLabel: string;
  project: string;
  name: string;
  email: string;
  /** Temps passé entre l'ouverture de la page et l'envoi, en millisecondes. */
  elapsed: number;
}

/** L'envoi direct est prêt quand la clé Resend et l'adresse de réception sont définies (variables d'environnement). */
export function contactReady() {
  return Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO);
}

const text = (v: unknown, max: number, min = 1) => (typeof v === 'string' && v.trim().length >= min && v.length <= max ? v.trim() : null);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateBrief(body: unknown): { ok: true; value: Brief } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') return { ok: false, error: 'invalid' };
  const b = body as Record<string, unknown>;
  const name = text(b.name, 120);
  const email = text(b.email, 254);
  const project = text(b.project, 5000);
  const needLabel = text(b.needLabel, 120);
  const whenLabel = text(b.whenLabel, 120);
  const budget = Array.isArray(b.budget) && b.budget.length === 2 && b.budget.every((n) => Number.isFinite(n) && n >= 0 && n < 10_000_000) ? ([b.budget[0], b.budget[1]] as [number, number]) : null;
  const startedAt = typeof b.startedAt === 'number' ? b.startedAt : NaN;
  const elapsed = Date.now() - startedAt;
  if (!name || !email || !EMAIL.test(email) || !project || !needLabel || !whenLabel || !budget) return { ok: false, error: 'invalid' };
  if (!Number.isFinite(elapsed) || elapsed < 0 || elapsed > 24 * 60 * 60 * 1000) return { ok: false, error: 'invalid' };
  return { ok: true, value: { name, email, project, needLabel, whenLabel, budget, elapsed } };
}

const euros = (n: number) => `${n.toLocaleString('fr-FR')} €`;

/**
 * Envoie le brief à CONTACT_TO par l'API Resend. Expéditeur : CONTACT_FROM, ou l'adresse d'essai de Resend tant que le
 * domaine n'est pas vérifié (elle n'écrit qu'à l'adresse du compte Resend). « Répondre » écrit au visiteur.
 */
export async function sendBrief(brief: Brief) {
  const lines = [
    `Besoin : ${brief.needLabel}`,
    `Budget : ${euros(brief.budget[0])} à ${euros(brief.budget[1])}`,
    `Délai : ${brief.whenLabel}`,
    '',
    'Projet :',
    brief.project,
    '',
    `${brief.name} · ${brief.email}`,
    '',
    '— Envoyé depuis le formulaire de contact du site.',
  ];
  const response = await fetch(`${process.env.RESEND_API_URL ?? 'https://api.resend.com'}/emails`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || 'Site Fabien Michaud <onboarding@resend.dev>',
      to: [process.env.CONTACT_TO],
      reply_to: brief.email,
      subject: `Nouveau brief : ${brief.needLabel} — ${brief.name}`.slice(0, 200),
      text: lines.join('\n'),
    }),
  });
  if (!response.ok) throw new Error(`Resend ${response.status} : ${(await response.text()).slice(0, 300)}`);
}
