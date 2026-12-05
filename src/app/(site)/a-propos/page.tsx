import type { Metadata } from 'next';
import { load } from '@/sanity/live';
import { aboutPageQuery } from '@/sanity/queries';
import type { AboutPageQueryResult } from '@/sanity/sanity.types';
import { AboutView } from '@/views/AboutView';

export const metadata: Metadata = { title: 'À propos' };

export default async function Page() {
  const page = await load<AboutPageQueryResult>(aboutPageQuery, { locale: 'fr' });
  return <AboutView page={page} />;
}
