
export const instant = false;
/*
KASNIJE IMLEMENTIRATI DA LINKOVI MOGU BITI IKONICE SA SLICICAMA, KADA BUDEM RADIO SA UPLOADOM SLIKA PREKO BUCKETA...
KASNIJE IMPLEMENTIRATI LIGHT I DARK MODE

*/

import Link from "next/link";


import SiteLogoImage from "@/app/_components/SiteLogoImage";
import { MojJSON, Sajt } from "../../_lib/Interfaces";
import { getServerSession } from "next-auth";
import { options } from "../../api/auth/[...nextauth]/options";
import {
  _json,
  
  convertJSON,
  
  getDefaultGlobalStyles,
} from "../../[restaurantSlug]/(user)/_json";
import createGlobalStylesObject from "../../_lib/CMS/createGlobalStylesObject";
import { getUserHeader } from "../../_lib/getUserHeaderFooter";



export default async function Header({ slug,isEditing=false }: { slug: string,isEditing?:boolean }) {


  const [{restoran,site,header,links},session] = await Promise.all([
    getUserHeader(slug),
     getServerSession(options)
  ]);
  


  const globalStyles =
    createGlobalStylesObject(site) || getDefaultGlobalStyles();
  const json = convertJSON(site.jsonCSS || _json(restoran), globalStyles);
  // createCompiledJsonFile(_json())
  return (
    <header
      id="header"
      className="@container flex flex-row items-center gap-3"
      style={json['header'].css || {}}
    >
      {header.hasLogo && isEditing ? (
        <button id="header-logo" style={json['header-logo'].css || {}}>
          <HeaderLogoInsides site={site} json={json} hasLogo={header.hasLogo} />
        </button>
      ) : (
        <Link
          href={isEditing ? `/${slug}/admin/edit` : `/${slug}`}
          id="header-logo"
          style={json['header-logo'].css || {}}
        >
          <HeaderLogoInsides site={site} json={json} hasLogo={header.hasLogo} />
        </Link>
      )}

      <nav
        id="header-navigation"
        className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-2"
        style={json['header-navigation'].css || {}}
      >
        {links.map((link) =>
          isEditing ? (
            <button
              className="text-xs font-medium whitespace-nowrap"
              style={{
                color: 'var(--restaurant-accent)',
                ...json['header-navigation-link'].css,
                ...(!session?.user ? { pointerEvents: 'none' } : {}),
              }}
              key={link.linkId}
            >
              {' '}
              {link.text}
            </button>
          ) : (
            <Link
              key={link.linkId}
              href={
                isEditing
                  ? `/${slug}/admin/edit/${link.url
                      .replace(/^\/+/, '')
                      .replace(new RegExp(`^${slug}/?`), '')}`
                  : link.url
              }
              className="text-xs font-medium whitespace-nowrap"
              style={{
                color: 'var(--restaurant-accent)',
                ...json['header-navigation-link'].css,
                ...(!session?.user ? { pointerEvents: 'none' } : {}),
              }}
            >
              {link.text}
            </Link>
          ),
        )}

        {session?.user?.role === 'admin' && !isEditing && (
          <Link
            href={`/${slug}/admin`}
            className="ml-1 shrink-0 rounded-full border border-[var(--restaurant-border)] px-3 py-2 text-sm font-semibold text-[var(--restaurant-accent)] transition hover:bg-[var(--restaurant-accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--restaurant-accent)]"
          >
            Admin
          </Link>
        )}
      </nav>
    </header>
  );
}
function HeaderLogoInsides({
  json,
  site,
  hasLogo,
}: {
  json: Record<string, MojJSON>;
  site: Sajt;
  hasLogo: boolean;
}) {
  return( <>
  <div id="header-logo-logo" style={json['header-logo-logo'].css || {}}>
    <SiteLogoImage
      src={site.logoUrl}
      alt=""
      width={40}
      height={40}
      className="h-full w-full object-contain"
      fallbackClassName="h-full w-full"
      fallbackText={json['header-logo-naslov']?.text?.trim().charAt(0) || "R"}
      showFallback={hasLogo}
    />
  </div>

  <span
    id="header-logo-naslov"
    className="truncate font-bold text-base leading-tight"
    style={json['header-logo-naslov'].css || {}}
  >
            {json['header-logo-naslov'].text}
          </span>
  </>)
}
