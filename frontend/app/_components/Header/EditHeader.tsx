"use client"

import Link from "next/link";
import { Headerr, Linkk } from "../../_lib/Interfaces";
import { useClientJSON } from "@/app/_context/CMSContext/clientJSONStore";
import { HeaderLogoInsides } from "../SiteLogoImage";


export default  function EditHeader({logoUrl, slug,isEditing=false,header,links }: { logoUrl?: string; slug: string,isEditing?:boolean,header:Headerr;links:Linkk[] }) {



const json = useClientJSON().json;
 
  

  
  return (
    <header
      id="header"
      className="@container flex flex-row items-center gap-3"
      style={json['header'].css || {}}
    >
      {header.hasLogo && isEditing ? (//restoran ima logo i u edit modu sam
        <button id="header-logo" style={json['header-logo'].css || {}}>
          <HeaderLogoInsides logoUrl={logoUrl} json={json} hasLogo={header.hasLogo} />
        </button>
      ) : (//nisam u edit modu ili restoran nema logo
        <Link
          href={isEditing ? `/${slug}/admin/edit` : `/${slug}`}
          id="header-logo"
          style={json['header-logo'].css || {}}
        >
          <HeaderLogoInsides logoUrl={logoUrl} json={json} hasLogo={header.hasLogo} />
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

