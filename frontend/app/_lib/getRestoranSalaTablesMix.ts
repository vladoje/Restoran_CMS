
import { notFound } from "next/navigation";
import { mapRezervacija, RezervacijaPopunjena } from "./getRezervacije";
import { cacheLife, cacheTag } from "next/cache";
import { createAnonClient } from "@/utils/supabase/annon";
import { getSiteWithSlug } from "./getRestoran";



// export async function getRestoranSalaAndTables(slug: string) {
//   const supabase = await createClient(await cookies());

//   const { data, error } = await supabase
//     .from("Restorani")
//     .select(`
//       *,
//       sala:Sale!restoranId (*,
//       tables:Stolovi!salaId(*)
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
//     sala: data?.sala[0],
//     tables:data?.sala[0]?.tables??[]
//   };
// }
async function getCachedRestoranSalaAndTables(slug: string) {
  "use cache";

  cacheLife("hours");
  cacheTag(`restaurant-${slug}-sala-tables`);

  const supabase = createAnonClient();

  const { data, error } = await supabase
    .from("Restorani")
    .select(`
      *,
      sala:Sale!restoranId (*,
      tables:Stolovi!salaId(*)
      )
    `)
    .eq("slug", slug)
    .single();

  if (error) throw error;



  return {
    restoran: data,
    sala: data?.sala[0],
    tables:data?.sala[0]?.tables??[]
  };
}

export async function getRestoranSalaAndTables(slug: string) {
  try {
    return await getCachedRestoranSalaAndTables(slug);
  } catch (error) {
    console.error(error);
    notFound();
  }
}

// export async function getNewAndOldAndSiteAndRestoranAndSalaAndTables(userId: number) {
 
//    const now = new Date();

//   const { data, error } = await createClient(await cookies())
//     .from("Rezervacije")
//     .select(`
//       *,
//      restoran:Restorani!restoranId (
//   *,
//   site:Sajtovi!siteId (*),
//   sala:Sale!restoranId (
//     *,
//     tables:Stolovi!salaId (*)
//   )
// )
//     `)
//     .eq("userId", userId);

//   if (error) {
//     console.error(error);
//     notFound();
//   }
//   const rezervacije=data?.map(mapRezervacija) ?? []
  
//   const activeReservations = rezervacije.filter(
//     (res) => res.dateTime > now
//   );

//   const pastReservations = rezervacije.filter(
//     (res) => res.dateTime < now
//   );
// //  console.log(data[0].restoran.sala[0]);
//   const restoran = data[0]?.restoran ?? null;
//   const site = data[0]?.restoran.site ?? null;
//   const sala = data[0]?.restoran.sala[0] ?? null;
//   const tables = data[0]?.restoran.sala[0].tables ?? [];
 

//   return {
//     activeReservations,
//     pastReservations,
//     restoran,
//     sala,
//     tables,
//     site
//   };
// }

async function getCachedNewAndOldAndSiteAndRestoranAndSalaAndTables(
  userId: number,
  restaurantSlug: string,
) {
  "use cache";

  cacheLife("hours");
  cacheTag(`restaurant-${userId}-reservations-site-sala-tables-new-old`);

  const supabase = createAnonClient();

   const now = new Date();

  const { data, error } = await supabase
    .from("Rezervacije")
    .select(`
      *,
     restoran:Restorani!restoranId (
  *,
  site:Sajtovi!siteId (*),
  sala:Sale!restoranId (
    *,
    tables:Stolovi!salaId (*)
  )
)
    `)
    .eq("userId", userId);

  if (error) throw error;

  const rezervacije=data?.map(mapRezervacija) ?? []
  
  const activeReservations = rezervacije.filter(
    (res) => res.dateTime > now
  );

  const pastReservations = rezervacije.filter(
    (res) => res.dateTime < now
  );
//  console.log(data[0].restoran.sala[0]);
  const restoran = data[0]?.restoran ?? null;
  let site = data[0]?.restoran.site ?? null;
  if (data.length === 0) {
    const siteData = await getSiteWithSlug(restaurantSlug);
    site = siteData.site;
  }
  const sala = data[0]?.restoran.sala[0] ?? null;
  const tables = data[0]?.restoran.sala[0].tables ?? [];
 

  return {
    activeReservations,
    pastReservations,
    restoran,
    sala,
    tables,
    site
  };
}

export async function getNewAndOldAndSiteAndRestoranAndSalaAndTables(
  userId: number,
  restaurantSlug: string,
) {
  try {
    return await getCachedNewAndOldAndSiteAndRestoranAndSalaAndTables(
      userId,
      restaurantSlug,
    );
  } catch (error) {
    console.error(error);
    notFound();
  }
}









//restoran+user++sala++tables++rezervacije++specialDates++openingHours++site

// export async function getEverything(userId: number) {

//   const { data, error } = await createClient(await cookies())
//     .from("Rezervacije")
//     .select(`
//       *,
//      restoran:Restorani!restoranId (
//   *,
//   site:Sajtovi!siteId (*),
//   sala:Sale!restoranId (
//     *,
//     tables:Stolovi!salaId (*)
//   ),
//   openingHours:OpeningHours!restoranId(*),
//   slobodniDani:SlobodniDani!restoranId(*)
// )
//     `)
//     .eq("userId", userId);

//   if (error) {
//     console.error(error);
//     notFound();
//   }

//   const rezervacije=data?.map(mapRezervacija) ?? []
  

//   const restoran = data[0]?.restoran ?? null;
//   const site = data[0]?.restoran.site ?? null;
//   const sala = data[0]?.restoran.sala[0] ?? null;
//   const tables = sala.tables ?? [];
//   const openingHours = data[0]?.restoran.openingHours ?? [];
//   const slobodniDani = data[0]?.restoran.slobodniDani ?? [];


  
  
//   return {
// rezervacije,
//     restoran,
//     sala,
//     tables,
//     site,
//     openingHours,
//     slobodniDani
//   };
// }
async function getCachedEverything(userId: number, slug: string) {
  "use cache";

  cacheLife("hours");
  cacheTag(`restaurant-${userId}-everything`);

  const supabase = createAnonClient();

  const { data, error } = await supabase
    .from("Restorani")
    .select(`
      *,
      site:Sajtovi!siteId (*),
      sala:Sale!restoranId (
        *,
        tables:Stolovi!salaId (*)
      ),
      openingHours:OpeningHours!restoranId(*),
      slobodniDani:SlobodniDani!restoranId(*),
      Rezervacije!restoranId (*)
    `)
    .eq("slug", slug)
    .eq("Rezervacije.userId", userId)
    .single();

  if (error) throw error;

  const restoran = data;
  const rezervacije = (data.Rezervacije ?? []).map(mapRezervacija);
  const site = data.site ?? null;
  const sala = data.sala?.[0] ?? null;
  const tables = sala?.tables ?? [];
  const openingHours = data.openingHours ?? [];
  const slobodniDani = data.slobodniDani ?? [];

  return {
    rezervacije,
    restoran,
    sala,
    tables,
    site,
    openingHours,
    slobodniDani
  };
}

export async function getEverything(userId: number, slug: string) {
  try {
    return await getCachedEverything(userId, slug);
  } catch (error) {
    console.error(error);
    notFound();
  }
}


// export async function getEverythingButSite(userId: number) {

//   const { data, error } = await createClient(await cookies())
//     .from("Rezervacije")
//     .select(`
//       *,
//      restoran:Restorani!restoranId (
//   *,
//   sala:Sale!restoranId (
//     *,
//     tables:Stolovi!salaId (*)
//   ),
//   openingHours:OpeningHours!restoranId(*),
//   slobodniDani:SlobodniDani!restoranId(*)
// )
//     `)
//     .eq("userId", userId);

//   if (error) {
//     console.error(error);
//     notFound();
//   }
//   const rezervacije=data?.map(mapRezervacija) ?? []
//   // console.log(data);
  


//   const restoran = data[0]?.restoran ?? null;

 
//   const sala = data[0]?.restoran.sala[0] ?? null;
//   const tables = data[0]?.restoran.sala[0].tables ?? [];
//   const openingHours = data[0]?.restoran.openingHours ?? [];
//   const slobodniDani = data[0]?.restoran.slobodniDani ?? [];

//   return {
//   rezervacije,
//     restoran,
//     sala,
//     tables,
//     openingHours,
//     slobodniDani
//   };
// }


async function getCachedEverythingButSite(userId: number) {
  "use cache";

  cacheLife("hours");
  cacheTag(`restaurant-${userId}-everything-but-site`);

  const supabase = createAnonClient();

  const { data, error } = await supabase
    .from("Rezervacije")
    .select(`
      *,
     restoran:Restorani!restoranId (
  *,
  sala:Sale!restoranId (
    *,
    tables:Stolovi!salaId (*)
  ),
  openingHours:OpeningHours!restoranId(*),
  slobodniDani:SlobodniDani!restoranId(*)
)
    `)
    .eq("userId", userId);

  if (error) throw error;

  const rezervacije=data?.map(mapRezervacija) ?? []
  // console.log(data);
  


  const restoran = data[0]?.restoran ?? null;

 
  const sala = data[0]?.restoran.sala[0] ?? null;
  const tables = data[0]?.restoran.sala[0].tables ?? [];
  const openingHours = data[0]?.restoran.openingHours ?? [];
  const slobodniDani = data[0]?.restoran.slobodniDani ?? [];

  return {
  rezervacije,
    restoran,
    sala,
    tables,
    openingHours,
    slobodniDani
  };
}

export async function getEverythingButSite(userId: number) {
  try {
    return await getCachedEverythingButSite(userId);
  } catch (error) {
    console.error(error);
    notFound();
  }
}







// export async function getEverythingButSiteAdmin(slug: string) {
// // restoran++rezervacije++sala++tables++radnoVrijeme++rezervacijeZaDanas+rezervacijeZaOvuSedmicu+RezervacijeuToku

//   const { data, error } = await createClient(await cookies())
//     .from("Restorani")
//     .select(`
//       *,
//       rezervacije:Rezervacije!restoranId(*),
//       sala:Sale!restoranId (
//     *,
//     tables:Stolovi!salaId (*)
//   ),
//   openingHours:OpeningHours!restoranId(*),
//   slobodniDani:SlobodniDani!restoranId(*)
//     `)
//     .eq("slug", slug).single();

//   if (error) {
//     console.error(error);
//     notFound();
//   }

//  const sala = data.sala?.[0] ?? null;
// const tables = sala?.tables ?? [];
//   const openingHours = data?.openingHours ?? [];
//   const radnoVrijeme = [...openingHours].sort(
//     (a, b) => a.dayOfWeek - b.dayOfWeek,
//   );
//   const slobodniDani = data?.slobodniDani ?? [];
 
//   const rezervacije=data?.rezervacije?.map(mapRezervacija) ?? []
  


//    const now7 = new Date();


//   let day = now7.getDay();
//   if (day === 0) day = 7;

//   const diff = day - 1;

//   const monday = new Date(now7);
//   monday.setDate(now7.getDate() - diff);
//   monday.setHours(0, 0, 0, 0);


//   const end7 = new Date(monday);
//   end7.setDate(end7.getDate() + 7);
//   end7.setHours(0, 0, 0, 0);

//   const rezervacijeZaOvuSedmicu = rezervacije.filter(
//     (res:RezervacijaPopunjena) => res.dateTime >= monday&&res.dateTime < end7
//   );



//     const start1 = new Date();
//   start1.setHours(0, 0, 0, 0);

//   const end1 = new Date(start1);
//   end1.setHours(23, 59, 59, 999);

//     const rezervacijeZaDanas = rezervacije.filter(
//     (res:RezervacijaPopunjena) => res.dateTime > start1&&res.dateTime < end1
//   );

//     const startProgress = new Date();
//   startProgress.setMinutes(startProgress.getMinutes() - data?.trajanjeRezervacije);

//   const endProgress = new Date();
//   endProgress.setMinutes(endProgress.getMinutes() + data?.trajanjeRezervacije);

//     const rezervacijeUToku = rezervacije.filter(
//     (res:RezervacijaPopunjena) => res.dateTime > startProgress&&res.dateTime < endProgress
//   );


//   return {
//   rezervacije,
//   rezervacijeZaOvuSedmicu,
//   rezervacijeZaDanas,
//   rezervacijeUToku,
//     restoran:data,
//     sala,
//     tables,
//     radnoVrijeme,
//     slobodniDani
//   };
// }


async function getCachedEverythingButSiteAdmin(slug: string) {
  "use cache";

  cacheLife("hours");
  cacheTag(`restaurant-${slug}-everything-admin`);

  const supabase = createAnonClient();

   const { data, error } = await supabase
    .from("Restorani")
    .select(`
      *,
      rezervacije:Rezervacije!restoranId(*),
      sala:Sale!restoranId (
    *,
    tables:Stolovi!salaId (*)
  ),
  openingHours:OpeningHours!restoranId(*),
  slobodniDani:SlobodniDani!restoranId(*)
    `)
    .eq("slug", slug).single();

  if (error) {
    console.error(error);
    notFound();
  }

 const sala = data.sala?.[0] ?? null;
const tables = sala?.tables ?? [];
  const openingHours = data?.openingHours ?? [];
  const radnoVrijeme = [...openingHours].sort(
    (a, b) => a.dayOfWeek - b.dayOfWeek,
  );
  const slobodniDani = data?.slobodniDani ?? [];
 
  const rezervacije=data?.rezervacije?.map(mapRezervacija) ?? []
  


   const now7 = new Date();


  let day = now7.getDay();
  if (day === 0) day = 7;

  const diff = day - 1;

  const monday = new Date(now7);
  monday.setDate(now7.getDate() - diff);
  monday.setHours(0, 0, 0, 0);


  const end7 = new Date(monday);
  end7.setDate(end7.getDate() + 7);
  end7.setHours(0, 0, 0, 0);

  const rezervacijeZaOvuSedmicu = rezervacije.filter(
    (res:RezervacijaPopunjena) => res.dateTime >= monday&&res.dateTime < end7
  );



    const start1 = new Date();
  start1.setHours(0, 0, 0, 0);

  const end1 = new Date(start1);
  end1.setHours(23, 59, 59, 999);

    const rezervacijeZaDanas = rezervacije.filter(
    (res:RezervacijaPopunjena) => res.dateTime > start1&&res.dateTime < end1
  );

    const startProgress = new Date();
  startProgress.setMinutes(startProgress.getMinutes() - data?.trajanjeRezervacije);

  const endProgress = new Date();
  endProgress.setMinutes(endProgress.getMinutes() + data?.trajanjeRezervacije);

    const rezervacijeUToku = rezervacije.filter(
    (res:RezervacijaPopunjena) => res.dateTime > startProgress&&res.dateTime < endProgress
  );


  return {
  rezervacije,
  rezervacijeZaOvuSedmicu,
  rezervacijeZaDanas,
  rezervacijeUToku,
    restoran:data,
    sala,
    tables,
    radnoVrijeme,
    slobodniDani
  };
}

export async function getEverythingButSiteAdmin(slug: string) {
  try {
    return await getCachedEverythingButSiteAdmin(slug);
  } catch (error) {
    console.error(error);
    notFound();
  }
}


