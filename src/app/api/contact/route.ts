import { NextResponse, type NextRequest } from 'next/server';
import { contactReady, sendBrief, validateBrief } from '@/lib/contact';

/**
 * Envoi du brief de la page Contact : le site transmet les réponses à l'adresse de Fabien par Resend. Garde-fous
 * invisibles pour le visiteur : même origine, délai minimal de remplissage, champs bornés, quelques envois par adresse IP.
 */
export async function POST(request: NextRequest) {
  if (!contactReady()) return NextResponse.json({ error: 'not_configured' }, { status: 503 });

  const origin = request.headers.get('origin');
  if (!origin || new URL(origin).host !== request.headers.get('host')) return NextResponse.json({ error: 'origin' }, { status: 403 });

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  if (limited(ip)) return NextResponse.json({ error: 'rate_limited' }, { status: 429 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'invalid' }, { status: 400 });
  }
  const brief = validateBrief(body);
  if (!brief.ok) return NextResponse.json({ error: brief.error }, { status: 400 });
  // Rempli en moins de 3 s : un robot, pas un visiteur. On répond comme si tout allait bien, sans rien envoyer.
  if (brief.value.elapsed < 3000) return NextResponse.json({ ok: true });

  try {
    await sendBrief(brief.value);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Contact : envoi Resend impossible', error);
    return NextResponse.json({ error: 'send_failed' }, { status: 502 });
  }
}

// Cinq envois par adresse IP toutes les 10 minutes, par instance du serveur : un frein, pas une garantie.
const WINDOW = 10 * 60 * 1000;
const MAX = 5;
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX;
}
