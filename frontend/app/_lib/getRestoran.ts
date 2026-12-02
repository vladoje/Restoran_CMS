import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import {  Sajt } from "./Interfaces";
import { cacheLife, cacheTag } from "next/cache";
import { createAnonClient } from "@/utils/supabase/annon";
export async function getRestoran(restoranId: number) {
  const { data, error } = await createClient(await cookies())
    .from("Restorani")
    .select("*")
    .eq("restoranId", restoranId)
    .single();
  if (error) {
    console.error(error);
    notFound();
  }
  return data;
}

async function getCachedRestoranWithSlug(slug: string) {
  "use cache";

  cacheLife("hours");
  cacheTag(`restaurant-${slug}`);

  const supabase = createAnonClient();

 const { data, error } =await supabase
    .from("Restorani")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) throw error;

   return data;
}

export async function getRestoranWithSlug(slug: string) {
  try {
    return await getCachedRestoranWithSlug(slug);
  } catch (error) {
    console.error(error);
    notFound();
  }
}


export async function getRestoranWithOwnerId(ownerId: number) {
  const { data, error } = await createClient(await cookies())
    .from("Restorani")
    .select("*")
    .eq("ownerId", ownerId)
    .single();
  if (error) {
    console.error(error);
    notFound();
  }
  return data;
}


async function getCachedSiteAndRestoran(slug: string) {
  "use cache";

  cacheLife("hours");
  cacheTag(`restaurant-site-${slug}`);

  const supabase = createAnonClient();

  const { data, error } = await supabase
    .from("Restorani")
    .select(`
      *,
      site:Sajtovi!siteId (*)
    `)
    .eq("slug", slug)
    .single();

  if (error) throw error;

  return {
    restoran: data,
    site: data.site as Sajt,
  };
}

export async function getSiteAndRestoran(slug: string) {
  try {
    return await getCachedSiteAndRestoran(slug);
  } catch (error) {
    console.error(error);
    notFound();
  }
}

async function getCachedSiteWithSlug(slug: string) {
  "use cache";

  cacheLife("hours");
  cacheTag(`restaurant-site-${slug}`);

  const supabase = createAnonClient();

  const { data, error } = await supabase
    .from("Restorani")
    .select(`
      siteId,
      site:Sajtovi!siteId (*)
    `)
    .eq("slug", slug)
    .single();

  if (error) throw error;

  return {
    site: data.site as unknown as Sajt,
  };
}

export async function getSiteWithSlug(slug: string) {
  try {
    return await getCachedSiteWithSlug(slug);
  } catch (error) {
    console.error(error);
    notFound();
  }
}