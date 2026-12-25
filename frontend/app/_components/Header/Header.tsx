
export const instant = false;


import Link from "next/link";
import { connection } from "next/server";
import  { HeaderLogoInsides } from "@/app/_components/SiteLogoImage";
import { getServerSession } from "next-auth";
import { options } from "../../api/auth/[...nextauth]/options";
import {
  _json,
  convertJSON,
  getDefaultGlobalStyles,
} from "../../[restaurantSlug]/(user)/_json";
import createGlobalStylesObject from "../../_lib/CMS/createGlobalStylesObject";
import { getUserHeader } from "../../_lib/getUserHeaderFooter";
import { getLogoUrl } from "@/app/_lib/addLogo";



export default async function Header({ slug,isEditing=false }: { slug: string,isEditing?:boolean }) {

  await connection();

  const [{restoran,site,header,links},session] = await Promise.all([
    getUserHeader(slug),
     getServerSession(options)

  ]);
let logoUrl
if(site.logoUrl){
  logoUrl= await getLogoUrl(site.logoUrl);
}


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
      {header.hasLogo && !isEditing&&
       ( <Link
          href={isEditing ? `/${slug}/admin/edit` : `/${slug}`}
          id="header-logo"
          style={json['header-logo'].css || {}}
        >
          <HeaderLogoInsides logoUrl={logoUrl} json={json} hasLogo={header.hasLogo} />
        </Link>)
      }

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
            className="ml-1 shrink-0 rounded-full border border-(--restaurant-border) px-3 py-2 text-sm font-semibold text-(--restaurant-accent) transition hover:bg-(--restaurant-accent-soft) focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--restaurant-accent)"
          >
            Admin
          </Link>
        )}
      </nav>
    </header>
  );
}

