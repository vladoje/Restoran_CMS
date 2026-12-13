"use client"
import Link from "next/link";


import Image from "next/image";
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
          <HeaderLogoInsides site={site} json={json} />
        </button>
      ) : (
        <Link
          href={isEditing ? `/${slug}/admin/edit` : `/${slug}`}
          id="header-logo"
          style={json['header-logo'].css || {}}
        >
          <HeaderLogoInsides site={site} json={json} />
        </Link>
      )}

      <nav
        id="header-navigation"
        className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-2"
        style={json['header-navigation'].css || {}}
      >
        {links.map((link) =>
         
            <button
            disabled={true}
            id="header-navigation-link"
              className="text-xs font-medium whitespace-nowrap"
              style={{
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
function HeaderLogoInsides({json,site} :{json:Record<string, MojJSON>,site:Sajt}){
  return( <>
  <div id="header-logo-logo" style={json['header-logo-logo'].css || {}}>
    <Image
      src={site.logoUrl}
      alt="logo"
      width={40}
      height={40}
      className="w-full h-full object-contain"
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
