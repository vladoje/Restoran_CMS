import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { Sto, User } from "./Interfaces";
import { cacheLife, cacheTag } from "next/cache";
import { createAnonClient } from "@/utils/supabase/annon";

export interface DBRezervacija {
  reservationId: number;
  restoranId: number;
  userId: number;
  tableId: number;
  dateTime: string;
  durration: string;
  numberOfPeople: number;
  note: string;
  status: string;
  user?: User;
  table?: Sto;
}
export interface RezervacijaPopunjena {
  reservationId: number;
  restoranId: number;
  userId: number;
  tableId: number;
  dateTime: Date;
  durration: string;
  numberOfPeople: number;
  note: string;
  status: string;
  user?: User;
  table?: Sto;
}
export function mapRezervacija(data: DBRezervacija): RezervacijaPopunjena {
  return {
    ...data,
    dateTime: new Date(data.dateTime),
  };
}
export async function getAllUserReservations(userId: number) {
  const { data, error } = await createClient(await cookies())
    .from("Rezervacije")
    .select("*")
    .eq("userId", userId);

  if (error) {
    console.error(error);
    notFound();
  }

  return data?.map(mapRezervacija) ?? [];
}
export async function getUserReservations(userId: number) {
  const now = new Date().toISOString();

  const { data, error } = await createClient(await cookies())
    .from("Rezervacije")
    .select("*")
    .eq("userId", userId)
    .gt("dateTime", now);

  if (error) {
    console.error(error);
    notFound();
  }

  return data?.map(mapRezervacija) ?? [];
}
export async function getReservation(reservationId: number) {
  const { data, error } = await createClient(await cookies())
    .from("Rezervacije")
    .select(`
      *,
      table:Stolovi(*)
    `)
    .eq("reservationId", reservationId)
    .single();

  if (error) {
    console.error(error);
    notFound();
  }

  return mapRezervacija(data);
}
export async function getOldUserReservations(userId: number) {
  const now = new Date().toISOString();

  const { data, error } = await createClient(await cookies())
    .from("Rezervacije")
    .select("*")
    .eq("userId", userId)
    .lt("dateTime", now);

  if (error) {
    console.error(error);
    notFound();
  }

  return data?.map(mapRezervacija) ?? [];
}

// export async function getNewAndOldAndSiteAndRestoran(userId: number) {
//   const now = new Date().toISOString();

//   const { data, error } = await createClient(await cookies())
//     .from("Rezervacije")
//     .select(`
//       *,
//       restoran:Restorani!restoranId(
//         *,
//         site:Sajtovi!siteId(*)
//       )
//     `)
//     .eq("userId", userId);

//   if (error) {
//     console.error(error);
//     notFound();
//   }

//   const activeReservations = data.filter(
//     (res) => res.dateTime > now
//   );

//   const pastReservations = data.filter(
//     (res) => res.dateTime < now
//   );

//   const restoran = data[0]?.restoran ?? null;
//   const site = restoran?.site ?? null;

//   return {
//     activeReservations,
//     pastReservations,
//     restoran,
//     site,
//   };
// }

async function getCachedNewAndOldAndSiteAndRestoran(userId: number) {
  "use cache";
  const now = new Date().toISOString();
  cacheLife("hours");
  cacheTag(`restaurant-${userId}-newAndOld`);

  const supabase = createAnonClient();

  const { data, error } = await supabase
    .from("Rezervacije")
    .select(`
      *,
      restoran:Restorani!restoranId(
        *,
        site:Sajtovi!siteId(*)
      )
    `)
    .eq("userId", userId);

  if (error) throw error;

  const activeReservations = data.filter(
    (res) => res.dateTime > now
  );

  const pastReservations = data.filter(
    (res) => res.dateTime < now
  );

  const restoran = data[0]?.restoran ?? null;
  const site = restoran?.site ?? null;



     return {
    activeReservations,
    pastReservations,
    restoran,
    site,
  };
}

export async function getNewAndOldAndSiteAndRestoran(userId: number) {
  try {
    return await getCachedNewAndOldAndSiteAndRestoran(userId);
  } catch (error) {
    console.error(error);
    notFound();
  }
}



export async function get30dayReservationsForTables(tableIds: number[]) {
  const start = new Date();
  start.setHours(0, 0, 0, 0);

  const end = new Date(start);
  end.setDate(end.getDate() + 30);

  const { data, error } = await createClient(await cookies())
    .from("Rezervacije")
    .select("*")
    .in("tableId", tableIds) // Key constraint for the selected tables.
    .gte("dateTime", start.toISOString())
    .lt("dateTime", end.toISOString());

  if (error) {
    console.error(error);
    notFound();
  }

  return data?.map(mapRezervacija) ?? [];
}
export async function get30dayReservationsForRestoran(restoranId: number) {
  const start = new Date();
  start.setHours(0, 0, 0, 0);

  const end = new Date(start);
  end.setDate(end.getDate() + 30);

  const { data, error } = await createClient(await cookies())
    .from("Rezervacije")
    .select(
      `    *,
    user:Users(*),
    table:Stolovi(*)`,
    )
    .eq("restoranId", restoranId)
    .gte("dateTime", start.toISOString())
    .lt("dateTime", end.toISOString());

  if (error) {
    console.error(error);
    notFound();
  }

  return data?.map(mapRezervacija) ?? [];
}

export async function getOldReservationsForRestoran(restoranId: number) {
  const start = new Date();
  start.setHours(0, 0, 0, 0);

  const { data, error } = await createClient(await cookies())
    .from("Rezervacije")
    .select(
      `    *,
    user:Users(*),
    table:Stolovi(*)`,
    )
    .eq("restoranId", restoranId)
    .lt("dateTime", start.toISOString());

  if (error) {
    console.error(error);
    notFound();
  }

  return data?.map(mapRezervacija) ?? [];
}
export async function get7dayReservationsForRestoran(restoranId: number) {
  const now = new Date();
  // const danas = now.toISOString().slice(0, 10);

  let day = now.getDay();
  if (day === 0) day = 7;

  const diff = day - 1;

  const monday = new Date(now);
  monday.setDate(now.getDate() - diff);
  monday.setHours(0, 0, 0, 0);

  // const defaultDate = monday.toISOString().slice(0, 10);
  // const start = new Date();

  const end = new Date(monday);
  end.setDate(end.getDate() + 7);
  end.setHours(0, 0, 0, 0);
  // console.log(monday, end);

  const { data, error } = await createClient(await cookies())
    .from("Rezervacije")
    .select(
      `    *,
    user:Users(*),
    table:Stolovi(*)`,
    )
    .eq("restoranId", restoranId)
    .gte("dateTime", monday.toISOString())
    .lt("dateTime", end.toISOString());

  if (error) {
    console.error(error);
    notFound();
  }

  return data?.map(mapRezervacija) ?? [];
}
export async function getTodayReservationsForRestoran(restoranId: number) {
  const start = new Date();
  start.setHours(0, 0, 0, 0);

  const end = new Date(start);
  end.setHours(23, 59, 59, 999);

  const { data, error } = await createClient(await cookies())
    .from("Rezervacije")
    .select(
      `    *,
    user:Users(*),
    table:Stolovi(*)`,
    )
    .eq("restoranId", restoranId)
    .gte("dateTime", start.toISOString())
    .lt("dateTime", end.toISOString());

  if (error) {
    console.error(error);
    notFound();
  }

  return data?.map(mapRezervacija) ?? [];
}
export async function getReservationsInProgressForRestoran(
  restoranId: number,
  trajanjeRezervacije: number,
) {
  const start = new Date();
  start.setMinutes(start.getMinutes() - trajanjeRezervacije);

  const end = new Date();
  end.setMinutes(end.getMinutes() + trajanjeRezervacije); //nisam siguran za dodavanje minuta na kraj, definitivno treba dodati
  //ako je neko dosao prije rezervacije ali da li to treba biti cijela rezervacija poslije,
  //ne moze niko biti potvrdjen da je dosao ako mu rezervacija krece tek za 2h npr

  const { data, error } = await createClient(await cookies())
    .from("Rezervacije")
    .select(
      `    *,
    user:Users(*),
    table:Stolovi(*)`,
    )
    .eq("restoranId", restoranId)
    .eq("status", "Confirmed")
    .gte("dateTime", start.toISOString())
    .lt("dateTime", end.toISOString());

  if (error) {
    console.error(error);
    notFound();
  }

  return data?.map(mapRezervacija) ?? [];
}
