import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { Sajt } from "./Interfaces";
import { cacheLife, cacheTag } from "next/cache";
import { createAnonClient } from "@/utils/supabase/annon";

export async function getLink(linkId: number) {
  const { data, error } = await createClient(await cookies())
    .from("Links")
    .select("*")
    .eq("linkId", linkId)
    .single();

  if (error) {
    console.error(error);
    notFound();
  }
  return data;
}
export async function getLinkWithHeaderId(headerId: number) {
  const { data, error } = await createClient(await cookies())
    .from("Links")
    .select("*")
    .eq("headerId", headerId);

  if (error) {
    console.error(error);
    notFound();
  }
  return data;
}
export async function getLinkWithFooterId(footerId: number) {
  const { data, error } = await createClient(await cookies())
    .from("Links")
    .select("*")
    .eq("footerId", footerId);

  if (error) {
    console.error(error);
    notFound();
  }
  return data;
}
export async function getHeader(headerId: number) {
  const { data, error } = await createClient(await cookies())
    .from("Headers")
    .select("*")
    .eq("headerId", headerId)
    .single();

  if (error) {
    console.error(error);
    notFound();
  }
  return data;
}
export async function getFooter(footerId: number) {
  const { data, error } = await createClient(await cookies())
    .from("Footers")
    .select("*")
    .eq("footerId", footerId)
    .single();

  if (error) {
    console.error(error);
    notFound();
  }
  return data;
}
// restoran++site++links
// export async function getUserNavigation(slug: string) {
//   const supabase = await createClient(await cookies());

//   const { data, error } = await supabase
//     .from("Restorani")
//     .select(`
//      site:Sajtovi!siteId (
//         *,
//         header:Headers!headerId (
//           headerId,
//           links:Links!headerId (*)
//         )
//       )
//     `)
//     .eq("slug", slug)
//     .single();

//   if (error) {
//     console.error(error);
//     notFound();
//   }


// return {
//   links: (data.site as unknown as Sajt).header.links
// };
// }
async function getCachedtUserNavigation(slug: string) {
  "use cache";

  cacheLife("hours");
  cacheTag(`restaurant-links-${slug}`);

  const supabase = createAnonClient();

  const { data, error } = await supabase
    .from("Restorani")
    .select(`
     site:Sajtovi!siteId (
        *,
        header:Headers!headerId (
          headerId,
          links:Links!headerId (*)
        )
      )
    `)
    .eq("slug", slug)
    .single();
  if (error) throw error;

return {
  links: (data.site as unknown as Sajt).header.links
};
}

export async function getUserNavigation(slug: string) {
  try {
    return await getCachedtUserNavigation(slug);
  } catch (error) {
    console.error(error);
    notFound();
  }
}
//ogranicio na 1 restoran 1 sajt