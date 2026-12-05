import type { Metadata } from 'next';
import { load } from '@/sanity/live';
import { servicesPageQuery } from '@/sanity/queries';
import type { ServicesPageQueryResult } from '@/sanity/sanity.types';
import { ServicesView } from '@/views/ServicesView';

export const metadata: Metadata = { title: 'Services' };

export default async function Page() {
  const page = await load<ServicesPageQueryResult>(servicesPageQuery, { locale: 'fr' });
  return <ServicesView page={page} />;
}
