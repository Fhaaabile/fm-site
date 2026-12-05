import type { Metadata } from 'next';
import { load } from '@/sanity/live';
import { labPageQuery } from '@/sanity/queries';
import type { LabPageQueryResult } from '@/sanity/sanity.types';
import { LabView } from '@/views/LabView';

export const metadata: Metadata = { title: 'Lab' };

export default async function Page() {
  const data = await load<LabPageQueryResult>(labPageQuery, { locale: 'fr' });
  return <LabView data={data} />;
}
