
import { notFound } from "next/navigation";
import { Foooter, Headerr, Linkk, Sajt } from "./Interfaces";
import { cacheLife, cacheTag } from "next/cache";
import { createAnonClient } from "@/utils/supabase/annon";

// export async function getUserHeader(slug: string) {
//   const supabase = await createClient(await cookies());

//   const { data, error } = await supabase
//     .from("Restorani")
//     .select(`
//       *,
//       site:Sajtovi!siteId (
//         *,
//         header:Headers!headerId (
//           *,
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

//   return {
//     restoran: data,
//     site: data.site as unknown as Sajt,
//     header: data.site.header as unknown as Headerr,
//     links: data.site.header.links as unknown as Linkk[]
//   };
// }
export async function getCachedUserHeader(slug: string) {
  "use cache";

  cacheLife("hours");
  cacheTag(`restaurant-header-${slug}`);

  const supabase = createAnonClient();

  const { data, error } = await supabase
    .from("Restorani")
    .select(`
      *,
      site:Sajtovi!siteId (
        *,
        header:Headers!headerId (
          *,
          links:Links!headerId (*)
        )
      )
    `)
    .eq("slug", slug)
    .single();

  if (error) throw error;

  return {
    restoran: data,
    site: data.site as unknown as Sajt,
    header: data.site.header as unknown as Headerr,
    links: data.site.header.links as unknown as Linkk[]
  };
}

export async function getUserHeader(slug: string) {
  try {
    return await getCachedUserHeader(slug);
  } catch (error) {
    console.error(error);
    notFound();
  }
}
// export async function getUserFooter(slug: string) {
//   const supabase = await createClient(await cookies());

//   const { data, error } = await supabase
//     .from("Restorani")
//     .select(`
//       *,
//       site:Sajtovi!siteId (
//         *,
//         footer:Footers!footerId (
//           *,
//           links:Links!footerId (*)
//         )
//       )
//     `)
//     .eq("slug", slug)
//     .single();

//   if (error) {
//     console.error(error);
//     notFound();
//   }

//   return {
//     restoran: data,
//     site: data.site as unknown as Sajt,
//     footer: data.site.footer as unknown as Foooter,
//     links: data.site.footer.links as unknown as Linkk[]
//   };
// }

export async function getCachedUserFooter(slug: string) {
  "use cache";

  cacheLife("hours");
  cacheTag(`restaurant-footer-${slug}`);

  const supabase = createAnonClient();

  const { data, error } = await supabase
    .from("Restorani")
    .select(`
      *,
      site:Sajtovi!siteId (
        *,
        footer:Footers!footerId (
          *,
          links:Links!footerId (*)
        )
      )
    `)
    .eq("slug", slug)
    .single();

  if (error) throw error;

  return {
    restoran: data,
    site: data.site as unknown as Sajt,
    footer: data.site.footer as unknown as Foooter,
    links: data.site.footer.links as unknown as Linkk[]
  };
}

export async function getUserFooter(slug: string) {
  try {
    return await getCachedUserFooter(slug);
  } catch (error) {
    console.error(error);
    notFound();
  }
}