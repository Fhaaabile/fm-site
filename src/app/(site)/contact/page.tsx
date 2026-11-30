import type { Metadata } from 'next';
import { BasicPage } from '@/views/BasicPage';

export const metadata: Metadata = { title: 'Contact' };

export default function Page() {
  return <BasicPage label="Contact" title="Parlons de votre projet." description="Trois questions suffisent pour commencer. Réponse sous 48 h ouvrées." />;
}
