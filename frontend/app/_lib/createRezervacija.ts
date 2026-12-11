"use server";
import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { getAllSpecialDates, getOpeningHours } from "./getWorkingHours";
import {  SlobodanDan } from "./Interfaces";
import { revalidateTag } from "next/cache";
import { getServerSession } from "next-auth";
import { options } from "../api/auth/[...nextauth]/options";

export async function createRezervacija(formData: FormData) {
  const restoranId = Number(formData.get("restoranId"));
  const session = await getServerSession(options);
    if (!session?.user) throw new Error('Korisnik nije ulogovan');
const userId=session.user.id
    const tableId = Number(formData.get("tableId"));
  const date = formData.get("date");
  const time = formData.get("time");
  const buffer = Number(formData.get("buffer"));
  const durration = Number(formData.get("durration"));
  const numberOfPeople = Number(formData.get("numberOfPeople"));
  const note = formData.get("note");
  
  if (!date || typeof date !== "string") throw new Error("Datum je obavezan");
  if (!time || typeof time !== "string") throw new Error("Vrijeme je obavezno");
  const dt = new Date(`${date}T${time}`);
  // console.log(`${date}T${time}`);
  if (isNaN(dt.getTime())) throw new Error("Datum i vrijeme nisu validni");
  const dateTime = dt.toISOString();
  const minuta = dt.getHours() * 60 + dt.getMinutes();

  const status = "Pending";

  const now = new Date();
  now.setHours(0, 0, 0, 0);

  const maxDate = new Date(now);
  maxDate.setDate(maxDate.getDate() + 30);

  if (dt > maxDate) {
    throw new Error("Možeš rezervisati najviše 30 dana unaprijed");
  }
  if (dt < new Date()) {
  throw new Error("Ne možeš rezervisati termin u prošlosti");
}
  if (isNaN(durration) || durration <= 0)
    throw new Error("Trajanje nije validno");

  if (isNaN(buffer) || buffer < 0) throw new Error("Buffer nije validan");
  if (note && typeof note !== "string")
    throw new Error("Napomena nije validna");
  if (!restoranId || !userId || !tableId) {
    throw new Error("Nedostaju podaci");
  }

  if (numberOfPeople <= 0) {
    throw new Error("Broj gostiju mora biti veći od 0");
  }

  if (!dateTime) {
    throw new Error("Datum je obavezan");
  }
  let danasnjiDan = dt.getDay() - 1;

  if (danasnjiDan === -1) danasnjiDan = 6;
  if (danasnjiDan === 0) danasnjiDan = 0;
  const specialDates: SlobodanDan[] = await getAllSpecialDates(restoranId);
const openingHour = (await getOpeningHours(restoranId)).find(
  (dan) => dan.dayOfWeek === danasnjiDan
);

if (!openingHour) {
  throw new Error("Radno vrijeme nije definisano");
}

  if (openingHour.isOpen === false) {
    throw new Error("Za izabrani datum restoran ne radi");
  }
  const specijalniDan = specialDates.find((datum) => datum.date === date);

  const hours = Number(time.split(":").at(0)) || 0;
  const minutes = hours * 60 + (Number(time.split(":").at(1)) || 0);

  let Shours: number, Sminutes: number, Ehours: number, Eminutes: number;

  if (specijalniDan) {
    if (specijalniDan.isOpen === false) {
      throw new Error("Za izabrani datum restoran ne radi");
    }
    Shours = Number(specijalniDan.start.split(":").at(0)) || 0;
    Sminutes =
      Shours * 60 + (Number(specijalniDan.start.split(":").at(1)) || 0);

    Ehours = Number(specijalniDan.end.split(":").at(0)) || 0;
    Eminutes = Ehours * 60 + (Number(specijalniDan.end.split(":").at(1)) || 0);
  } else {
    Shours = Number(openingHour.startTime.split(":").at(0)) || 0;
    Sminutes =
      Shours * 60 + (Number(openingHour.startTime.split(":").at(1)) || 0);

    Ehours = Number(openingHour.endTime.split(":").at(0)) || 0;
    Eminutes =
      Ehours * 60 + (Number(openingHour.endTime.split(":").at(1)) || 0);
  }

  if (minutes > Eminutes || minutes < Sminutes) {
    throw new Error("Rezervacija mora biti u toku radnog vremena");
  }
  // console.log(specijalniDan, openingHour, minutes, Eminutes, Sminutes);
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);

  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);

  const { data: existing } = await createClient(await cookies())
    .from("Rezervacije")
    .select("*")
    .eq("tableId", tableId)
    .gte("dateTime", startOfDay.toISOString())
    .lte("dateTime", endOfDay.toISOString());

  let zauzet = false;

  for (const rez of existing || []) {
    const rezDate = new Date(rez.dateTime);

    const startZauzeteMin = rezDate.getHours() * 60 + rezDate.getMinutes();

    const endZauzeteMin = startZauzeteMin + Number(rez.durration);

    if (
      startZauzeteMin < minuta + durration + buffer &&
      endZauzeteMin > minuta - buffer
    ) {
      zauzet = true;
      break;
    }
  }
  if (zauzet) {
    throw new Error("Rezervacija se preklapa sa drugom rezervacijom");
  }
  const { data, error } = await createClient(await cookies())
    .from("Rezervacije")
    .insert([
      {
        restoranId,
        userId,
        tableId,
        dateTime,
        durration,
        numberOfPeople,
        note,
        status,
      },
    ])
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Greška pri kreiranju rezervacije");
  }
  revalidateTag(`restaurant-${userId}-newAndOld`, { expire: 0 });
  revalidateTag(`restaurant-${userId}-reservations-site-sala-tables-new-old`, { expire: 0 });
  revalidateTag(`restaurant-${userId}-everything`, { expire: 0 });
  revalidateTag(`restaurant-${userId}-everything-but-site`, { expire: 0 });
  revalidateTag(`restaurant-${session.user.slug}-everything-admin`, { expire: 0 });
  return data;
}
export async function changeReservationStatus(
  reservationId: number,
  status: string,
) {
  if (status !== "Cancelled" && status !== "Confirmed") {
    throw new Error("Pogrešan status");
  }
 const session = await getServerSession(options);
    if (!session?.user) throw new Error('Korisnik nije ulogovan');
const userId=session.user.id
  const supabase = createClient(await cookies());

  const { data, error } = await supabase
    .from("Rezervacije")
    .update({ status })
    .eq("reservationId", reservationId)
    .select("*");

  if (error) {
    throw new Error("Greška pri update-u statusa");
  }

  if (!data || data.length === 0) {
    throw new Error("Rezervacija ne postoji");
  }
    revalidateTag(`restaurant-${userId}-newAndOld`, { expire: 0 });
  revalidateTag(`restaurant-${userId}-reservations-site-sala-tables-new-old`, { expire: 0 });
  revalidateTag(`restaurant-${userId}-everything`, { expire: 0 });
  revalidateTag(`restaurant-${userId}-everything-but-site`, { expire: 0 });
  revalidateTag(`restaurant-${session.user.slug}-everything-admin`, { expire: 0 });
  return data;
}

export async function editRezervacija(formData: FormData,reservationId:number) {
  const restoranId = Number(formData.get("restoranId"));
  const session = await getServerSession(options);
    if (!session?.user) throw new Error('Korisnik nije ulogovan');
const userId=session.user.id
    const tableId = Number(formData.get("tableId"));
  const date = formData.get("date");
  const time = formData.get("time");
  const buffer = Number(formData.get("buffer"));
  const durration = Number(formData.get("durration"));
  const numberOfPeople = Number(formData.get("numberOfPeople"));
  const note = formData.get("note");

  if (!date || typeof date !== "string") throw new Error("Datum je obavezan");
  if (!time || typeof time !== "string") throw new Error("Vrijeme je obavezno");
  const dt = new Date(`${date}T${time}`);
  // console.log(`${date}T${time}`);
  if (isNaN(dt.getTime())) throw new Error("Datum i vrijeme nisu validni");
  const dateTime = dt.toISOString();
  const minuta = dt.getHours() * 60 + dt.getMinutes();


  const now = new Date();
  now.setHours(0, 0, 0, 0);

  const maxDate = new Date(now);
  maxDate.setDate(maxDate.getDate() + 30);

  if (dt > maxDate) {
    throw new Error("Možeš rezervisati najviše 30 dana unaprijed");
  }
  if (dt < new Date()) {
  throw new Error("Ne možeš rezervisati termin u prošlosti");
}
  if (isNaN(durration) || durration <= 0)
    throw new Error("Trajanje nije validno");

  if (isNaN(buffer) || buffer < 0) throw new Error("Buffer nije validan");
  if (note && typeof note !== "string")
    throw new Error("Napomena nije validna");
  if (!restoranId || !userId || !tableId) {
    throw new Error("Nedostaju podaci");
  }

  if (numberOfPeople <= 0) {
    throw new Error("Broj gostiju mora biti veći od 0");
  }

  if (!dateTime) {
    throw new Error("Datum je obavezan");
  }
  let danasnjiDan = dt.getDay() - 1;

  if (danasnjiDan === -1) danasnjiDan = 6;
  if (danasnjiDan === 0) danasnjiDan = 0;
  const specialDates: SlobodanDan[] = await getAllSpecialDates(restoranId);
const openingHour = (await getOpeningHours(restoranId)).find(
  (dan) => dan.dayOfWeek === danasnjiDan
);

if (!openingHour) {
  throw new Error("Radno vrijeme nije definisano");
}

  if (openingHour.isOpen === false) {
    throw new Error("Za izabrani datum restoran ne radi");
  }
  const specijalniDan = specialDates.find((datum) => datum.date === date);

  const hours = Number(time.split(":").at(0)) || 0;
  const minutes = hours * 60 + (Number(time.split(":").at(1)) || 0);

  let Shours: number, Sminutes: number, Ehours: number, Eminutes: number;

  if (specijalniDan) {
    if (specijalniDan.isOpen === false) {
      throw new Error("Za izabrani datum restoran ne radi");
    }
    Shours = Number(specijalniDan.start.split(":").at(0)) || 0;
    Sminutes =
      Shours * 60 + (Number(specijalniDan.start.split(":").at(1)) || 0);

    Ehours = Number(specijalniDan.end.split(":").at(0)) || 0;
    Eminutes = Ehours * 60 + (Number(specijalniDan.end.split(":").at(1)) || 0);
  } else {
    Shours = Number(openingHour.startTime.split(":").at(0)) || 0;
    Sminutes =
      Shours * 60 + (Number(openingHour.startTime.split(":").at(1)) || 0);

    Ehours = Number(openingHour.endTime.split(":").at(0)) || 0;
    Eminutes =
      Ehours * 60 + (Number(openingHour.endTime.split(":").at(1)) || 0);
  }

  if (minutes > Eminutes || minutes < Sminutes) {
    throw new Error("Rezervacija mora biti u toku radnog vremena");
  }
  // console.log(specijalniDan, openingHour, minutes, Eminutes, Sminutes);
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);

  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);
const supabase = createClient(await cookies());
  const { data: existing } = await supabase
    .from("Rezervacije")
    .select("*")
    .eq("tableId", tableId)
    .gte("dateTime", startOfDay.toISOString())
    .lte("dateTime", endOfDay.toISOString());

  let zauzet = false;
// let exists=false
for (const rez of existing || []) {
  if (rez.reservationId === reservationId) {
    
  continue;
}

  const rezDate = new Date(rez.dateTime);

    const startZauzeteMin = rezDate.getHours() * 60 + rezDate.getMinutes();

    const endZauzeteMin = startZauzeteMin + Number(rez.durration);

    if (
      startZauzeteMin < minuta + durration + buffer &&
      endZauzeteMin > minuta - buffer
    ) {
      zauzet = true;
      break;
    }
  }
  if (zauzet) {
    throw new Error("Rezervacija se preklapa sa drugom rezervacijom");
  }
  // if(!exists){
  //  throw new Error("Nepostojeca rezervacija");
  
  // }
  const { data: oldReservation, error: reservationError } = await supabase
  .from("Rezervacije")
  .select("*")
  .eq("reservationId", reservationId)
  .single();

if (reservationError || !oldReservation) {
  throw new Error("Rezervacija ne postoji");
}

// Provjeri ovlaštenja
if (oldReservation.userId !== userId) {
  if (session.user.role !== "admin") {
    throw new Error("Nemaš pravo uređivati ovu rezervaciju");
  }

  const { data: restaurantUser, error: restaurantUserError } = await supabase
    .from("RestaurantUsers")
    .select("restoranId")
    .eq("userId", userId)
    .eq("restoranId", oldReservation.restoranId)
    .single();

  if (restaurantUserError || !restaurantUser) {
    throw new Error("Nemaš pravo uređivati ovu rezervaciju");
  }
}

// Provjeri da se rezervacija uređuje unutar istog restorana
if (oldReservation.restoranId !== restoranId) {
  throw new Error("Rezervacija ne pripada ovom restoranu");
}
  const { data, error } = await supabase
    .from("Rezervacije")
    .update({
  tableId,
  dateTime,
  durration,
  numberOfPeople,
  note,
})
    .eq("reservationId",reservationId)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Greška pri kreiranju rezervacije");
  }
  revalidateTag(`restaurant-${userId}-newAndOld`, { expire: 0 });
  revalidateTag(`restaurant-${userId}-reservations-site-sala-tables-new-old`, { expire: 0 });
  revalidateTag(`restaurant-${userId}-everything`, { expire: 0 });
  revalidateTag(`restaurant-${userId}-everything-but-site`, { expire: 0 });
  revalidateTag(`restaurant-${session.user.slug}-everything-admin`, { expire: 0 });
  return data;
}