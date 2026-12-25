/*
KASNIJE IMLEMENTIRATI DA LINKOVI MOGU BITI IKONICE SA SLICICAMA, KADA BUDEM RADIO SA UPLOADOM SLIKA PREKO BUCKETA...
KASNIJE IMPLEMENTIRATI LIGHT I DARK MODE

*/

export const links =(slug:string)=> [
  {
    text: "Pocetna",
    url: `/${slug}/admin`,
  },
  {
    text: "Politika privatnosti",
    url: `/${slug}/admin/privacy-policy`,
  },
  {
    text: "Radno vrijeme",
    url: `/${slug}/admin/working-hours`,
  },
  {
    text: "Raspored stolova",
    url: `/${slug}/admin/layout`,
  },
  {
    text: "Rezervacije",
    url: `/${slug}/admin/reservations`,
  },
  {
    text: "Podesavanja",
    url: `/${slug}/admin/settings`,
  },
  {
    text: "Rezervisi",
    url: `/${slug}/admin/rezervisi`,
  },
   {
    text: "Uredi stranicu",
    url: `/${slug}/admin/edit/`,
  },
];

import Link from "next/link";
import {  getSiteWithSlug } from "../_lib/getRestoran";


import SiteLogoImage from "@/app/_components/SiteLogoImage";
import { getLogoUrl } from "../_lib/addLogo";


async function Header({ slug }: { slug: string }) {
  const {site} =await getSiteWithSlug(slug);
  let logoUrl 
  if(site.logoUrl){
    logoUrl = await getLogoUrl(site.logoUrl);
  } 
  return (
    <header className="sticky top-0 z-50 w-full border-b border-(--restaurant-border) bg-(--restaurant-surface)/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <Link
          href={`/${slug}/admin`}
          className="flex w-fit shrink-0 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--restaurant-accent)"
        >
          <SiteLogoImage
            src={logoUrl}
            alt=""
            width={36}
            height={36}
            className="rounded-md object-cover"
            fallbackClassName="h-9 w-9 text-sm"
          />
          <span className="leading-tight">
            <span className="block text-sm font-bold tracking-wide text-(--restaurant-text)">
              RESTORAN CMS
            </span>
            <span className="block text-xs text-(--restaurant-text-muted)">
              Administracija
            </span>
          </span>
        </Link>

        <nav
          aria-label="Administracija"
          className="flex min-w-0 items-center gap-1 overflow-x-auto pb-1 lg:justify-end lg:pb-0"
        >
          {links(slug).map((link, i) => (
            <Link
              key={i}
              href={link.url}
              className="shrink-0 rounded-full px-3 py-2 text-sm font-medium text-(--restaurant-text-muted) transition hover:bg-(--restaurant-accent-soft) hover:text-(--restaurant-accent) focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--restaurant-accent)"
            >
              {link.text}
            </Link>
          ))}
          <Link
            href={`/${slug}`}
            className="ml-1 shrink-0 rounded-full border border-(--restaurant-border) px-3 py-2 text-sm font-semibold text-(--restaurant-accent) transition hover:bg-(--restaurant-accent-soft) focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--restaurant-accent)"
          >
            User stranica
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
