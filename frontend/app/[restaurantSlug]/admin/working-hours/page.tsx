export const daysOfWeek2 = {
  0: "Ponedjeljak",
  1: "Utorak",
  2: "Srijeda",
  3: "Četvrtak",
  4: "Petak",
  5: "Subota",
  6: "Nedjelja",
};

import DateTable from "@/app/_components/DateTable";
import StandardWorkTime from "@/app/_components/StandardWorkTime";
import { getRestoranWithSlug } from "@/app/_lib/getRestoran";
// import { getUser } from "@/app/_lib/getUser";
import {
  getAllSpecialDates,
  getOpeningHours,
} from "@/app/_lib/getWorkingHours";
// import { Restoran, User } from "@/app/_lib/Interfaces";
import SpecialDatesList from "../../../_components/AllSpecialDates";
import { Restoran } from "@/app/_lib/Interfaces";

async function Page({
  params,
}: {
  params: Promise<{ restaurantSlug: string }>;
}) {
  const { restaurantSlug } = await params;
  // const [restoran, user]: [Restoran, User] = await Promise.all([
  //   getRestoranWithSlug(restaurantSlug),
  //   getUser(1),
  // ]);
  const restoran: Restoran = await getRestoranWithSlug(restaurantSlug);
  const specialDates = await getAllSpecialDates(restoran.restoranId);

  const openingHours = await getOpeningHours(restoran.restoranId);
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-6 pb-16 text-[var(--restaurant-text)] sm:px-6 sm:py-8">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--restaurant-secondary)]">
          Raspored
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight">
          Radno vrijeme
        </h1>
        <p className="mt-2 text-sm text-[var(--restaurant-text-muted)]">
          Postavite redovno radno vrijeme i izuzetke za praznike.
        </p>
      </header>
      {/* Sekcija za specifične datume */}
      <SpecialDatesList specialDates={specialDates} />

      <DateTable specialDates={specialDates} restoranId={restoran.restoranId} />

      {/* Standardno radno vrijeme */}
      <StandardWorkTime openingHours={openingHours} />
    </main>
  );
}

export default Page;
