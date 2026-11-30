import type { Metadata } from 'next';
import { BasicPage } from '@/views/BasicPage';

export const metadata: Metadata = { title: 'Lab' };

export default function Page() {
  return <BasicPage label="Lab" title="Essayer avant d’en avoir besoin." description="Prototypes, outils et petites choses animées. Ce qui marche ici finit souvent dans un projet client." />;
}
