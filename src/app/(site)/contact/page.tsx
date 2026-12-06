import type { Metadata } from 'next';
import { contactReady } from '@/lib/contact';
import { load } from '@/sanity/live';
import { contactPageQuery } from '@/sanity/queries';
import type { ContactPageQueryResult } from '@/sanity/sanity.types';
import { ContactView } from '@/views/ContactView';

export const metadata: Metadata = { title: 'Contact' };

export default async function Page() {
  const data = await load<ContactPageQueryResult>(contactPageQuery, { locale: 'fr' });
  return <ContactView data={data} direct={contactReady()} />;
}
