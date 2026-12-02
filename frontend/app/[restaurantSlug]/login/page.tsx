export const instant=false;
import ClientLogin from "@/app/_components/User/UserLogin/ClientLogin";
import {  getSiteAndRestoran } from "@/app/_lib/getRestoran";

import { _json, convertJSON, getDefaultGlobalStyles } from '@/app/[restaurantSlug]/(user)/_json';
import createGlobalStylesObject from "@/app/_lib/CMS/createGlobalStylesObject";


async function Page({
  params,
}: {
  params: Promise<{ restaurantSlug: string }>;
}) {
  const { restaurantSlug } = await params;
  const {restoran,site} =await getSiteAndRestoran(restaurantSlug);

  const globalStyles = createGlobalStylesObject(site) || getDefaultGlobalStyles();

  const json = convertJSON(site.jsonCSS || _json(restoran), globalStyles);
  return (
    <div>
      <ClientLogin restaurantSlug={restaurantSlug} restoranId={restoran.restoranId} json={json} />
    </div>
  );
}

export default Page;
