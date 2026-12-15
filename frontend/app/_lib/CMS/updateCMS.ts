"use server";
import type { MojJSON } from "@/app/_lib/Interfaces";
import { options } from "@/app/api/auth/[...nextauth]/options";
import { createClient } from "@/utils/supabase/server";
import { getServerSession } from "next-auth";
import { updateTag } from "next/cache";
import { cookies } from "next/headers";



export async function updateCMS(
  json: Record<string, MojJSON>,
  restoranId: number,
  siteId: number,
) {
  try {
    const supabase = await createClient(await cookies());

    if (!Number.isInteger(restoranId)) {
      throw new Error("Neispravan restoranId");
    }
    if (!Number.isInteger(siteId)) {
      throw new Error("Neispravan siteId");
    }
    const session = await getServerSession(options);
  if (!session?.user) throw new Error('Korisnik nije ulogovan');


    const { data: restoran, error: fetchError2 } = await supabase
      .from("Restorani")
      .select("*")
      .eq("restoranId", restoranId)
      .eq("ownerId", session.user.id)
      .eq("siteId", siteId)
      .single();

    if (fetchError2 || !restoran) {
      throw new Error("Restoran nije pronađena ili su podaci neispravni.");
    }

    const updateJSON: Record<string, MojJSON> = {};
    Object.entries(json).forEach(([name, obj]) => {
      updateJSON[name] = obj;
    });
    if (!Object.entries(json).length) {
      throw new Error("Restoran nije pronađena ili su podaci neispravni.");
    }


    const {data, error: updateError } = await supabase.rpc("update_cms_elements", {
      p_elements: updateJSON,
      p_site_id: siteId
    })
      

    if (updateError) {
      console.error("Supabase Error:", updateError);
      throw new Error("Greška pri spremanju promjena u bazu.");
    }
    updateTag(`restaurant-${session.user.id}-newAndOld`);
    updateTag(`restaurant-${session.user.id}-reservations-site-sala-tables-new-old`);
    updateTag(`restaurant-${session.user.id}-everything`);
    updateTag(`restaurant-${session.user.id}-everything-but-site`);

    // Slug uzimamo iz baze da revalidacija ne zavisi od (moguce starog) sesijskog slug-a.
    const slug = restoran.slug ?? session.user.slug;
    if (slug) {
      updateTag(`restaurant-${slug}-everything-admin`);
      updateTag(`restaurant-${slug}-sala-tables`);
      updateTag(`restaurant-site-${slug}`);
      // Header i Footer se kesiraju pod svojim tagovima i citaju site.jsonCSS.
      updateTag(`restaurant-header-${slug}`);
      updateTag(`restaurant-footer-${slug}`);
    }
    return { success: true, timestamp: Date.now() ,data};
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e.message : "Greška",
      timestamp: Date.now(),
    };
  }
}
/*
CREATE OR REPLACE FUNCTION update_cms_elements(
    p_site_id bigint,
    p_elements jsonb
)
RETURNS void
LANGUAGE plpgsql
AS $$
BEGIN
    UPDATE "Sajtovi"
    SET "jsonCSS" = COALESCE("jsonCSS", '{}'::jsonb) || p_elements
    WHERE "siteId" = p_site_id;
END;
$$;
*/
