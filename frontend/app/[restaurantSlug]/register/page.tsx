export const instant=false;
import ClientRegister from "@/app/_components/User/UserRegister/ClientRegister";
import {  getSiteAndRestoran } from "@/app/_lib/getRestoran";
import createGlobalStylesObject from '@/app/_lib/CMS/createGlobalStylesObject';
import { _json, convertJSON, getDefaultGlobalStyles } from '@/app/[restaurantSlug]/(user)/_json';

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
      <ClientRegister
          json={json}
        restaurantSlug={restaurantSlug}
        restoranId={restoran.restoranId}
      />
    </div>
  );
}

export default Page;
