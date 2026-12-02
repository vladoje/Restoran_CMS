import Profile from "@/app/_components/User/Profile/Profile";
import { _json, convertJSON, getDefaultGlobalStyles } from "../_json";
import createGlobalStylesObject from "@/app/_lib/CMS/createGlobalStylesObject";
import {  getSiteAndRestoran } from "@/app/_lib/getRestoran";


async function Page({ params }: { params: { restaurantSlug: string } }) {
  const slug = (await params).restaurantSlug;
  const {restoran,site} =await getSiteAndRestoran(slug);

  
  const globalStyles =
    createGlobalStylesObject(site) || getDefaultGlobalStyles();
  const json = convertJSON(site.jsonCSS || _json(restoran),globalStyles);

  return <Profile json={json} slug={slug}  />;
}

export default Page;
