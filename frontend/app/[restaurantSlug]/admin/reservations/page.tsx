import AdminSveRezervacije from "@/app/_components/AdminSveRezervacije";
import { getRestoranWithSlug } from "@/app/_lib/getRestoran";
import {
  get30dayReservationsForRestoran,
  getOldReservationsForRestoran,
} from "@/app/_lib/getRezervacije";
import { getAllTablesFromSala, getSala } from "@/app/_lib/getTables";
import { getOpeningHours } from "@/app/_lib/getWorkingHours";
import { OpeningHour, Restoran } from "@/app/_lib/Interfaces";

async function Page({
  params,
}: {
  params: Promise<{ restaurantSlug: string }>;
}) {
  const { restaurantSlug } = await params;
  const restoran: Restoran = await getRestoranWithSlug(restaurantSlug);
  const rezervacije = await get30dayReservationsForRestoran(
    restoran.restoranId,
  );
  const stareRezervacije = await getOldReservationsForRestoran(
    restoran.restoranId,
  );
  const sala = await getSala(restoran.restoranId);
  const stolovi = await getAllTablesFromSala(sala.salaId);
  const radnoVrijemee: OpeningHour[] = await getOpeningHours(
    restoran.restoranId,
  );
  const radnoVrijeme = [...radnoVrijemee].sort(
    (a, b) => a.dayOfWeek - b.dayOfWeek,
  );

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--restaurant-secondary)]">
          Upravljanje
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--restaurant-text)]">
          Rezervacije
        </h1>
        <p className="mt-2 text-sm text-[var(--restaurant-text-muted)]">
          Pregledajte predstojeće i ranije rezervacije za svoj restoran.
        </p>
      </header>
      <div className="space-y-6">
      <AdminSveRezervacije
        stolovi={stolovi}
        radnoVrijeme={radnoVrijeme}
        sortedRezervacija={rezervacije}
      />
      <AdminSveRezervacije
        stolovi={stolovi}
        radnoVrijeme={radnoVrijeme}
        label="Stare rezervacije"
        sortedRezervacija={stareRezervacije}
      />
      </div>
    </div>
  );
}

export default Page;
