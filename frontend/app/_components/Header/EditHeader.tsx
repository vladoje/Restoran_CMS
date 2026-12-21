"use client"
import Link from "next/link";


import SiteLogoImage from "@/app/_components/SiteLogoImage";
import { Headerr, Linkk, MojJSON, Sajt } from "../../_lib/Interfaces";

import { useClientJSON } from "@/app/_context/CMSContext/clientJSONStore";




export default  function EditHeader({ slug,isEditing=false,header,site,links }: { slug: string,isEditing?:boolean,header:Headerr;site:Sajt;links:Linkk[] }) {



const json = useClientJSON().json;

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
         
            <button

            id="header-navigation-link"
              className="text-xs font-medium whitespace-nowrap"
              style={{
              color: 'var(--restaurant-accent)',
                ...json['header-navigation-link'].css,
                
              }}
              key={link.linkId}
            >
              {' '}
              {link.text}
            </button>
        ) 
        }

       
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
