export const instant = false;

import { Sidebar } from '@/app/_components/AdminEditPages/Sidebar';

import { CMSEditProps, Main } from './[pageSlug]/page';
import { connection } from 'next/server';

export default async function Page({ params, searchParams }: CMSEditProps) {
  await connection();

  const [{ restaurantSlug: slug, pageSlug }, { preset }] = await Promise.all([
    params,
    searchParams,
  ]);

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden">
      <Sidebar />
      <Main preset={preset} pageSlug={pageSlug} slug={slug} />
    </div>
  );
}
