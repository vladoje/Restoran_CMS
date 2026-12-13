export const instant=false;
import createGlobalStylesObject from "@/app/_lib/CMS/createGlobalStylesObject";
import Footer from "../../_components/Footer/Footer";
import Header from "../../_components/Header/Header";
import { getDefaultGlobalStyles } from "./_json";
import {   getSiteWithSlug } from "@/app/_lib/getRestoran";


export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ restaurantSlug: string }>;
}) {
  // console.log(await params);
  const { restaurantSlug } = await params;
  const {site} = await getSiteWithSlug(restaurantSlug);


  const globalStyles =
    createGlobalStylesObject(site) || getDefaultGlobalStyles();


  return (
    <div
      className={`min-h-screen text-${globalStyles.text} flex flex-col bg-${globalStyles.bg}`}
    >
      <Header slug={restaurantSlug} />

      <main className="flex-1 m-2">{children}</main>

      <Footer slug={restaurantSlug} />
    </div>
  );
}
