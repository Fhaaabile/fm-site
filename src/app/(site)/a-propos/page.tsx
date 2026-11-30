import type { Metadata } from 'next';
import { BasicPage } from '@/views/BasicPage';

export const metadata: Metadata = { title: 'À propos' };

export default function Page() {
  return <BasicPage label="À propos" title="Designer produit. Et la marque qui va avec." description="Depuis plus de dix ans, je conçois des produits numériques et les identités qui les portent." />;
}
