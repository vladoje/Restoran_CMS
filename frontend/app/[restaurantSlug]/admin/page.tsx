export const instant=false;
import TwoButtons from "@/app/_components/AdminAddReservation/TwoButtons";
import AdminSveRezervacije from "@/app/_components/AdminSveRezervacije";
import { getEverythingButSiteAdmin } from "@/app/_lib/getRestoranSalaTablesMix";
import { RezervacijaPopunjena } from "@/app/_lib/getRezervacije";

async function Page({
  params,
}: {
  params: Promise<{ restaurantSlug: string }>;
}) {
  const { restaurantSlug } = await params;

  const {
  rezervacije,
  rezervacijeZaOvuSedmicu,
  rezervacijeZaDanas,
  rezervacijeUToku,
    restoran,
    sala,
    tables:stolovi,
    radnoVrijeme,
    // slobodniDani
  } = await getEverythingButSiteAdmin(restaurantSlug);
  


  const zauzetiStolovi: number[] = [];
  rezervacijeUToku?.map((rez:RezervacijaPopunjena) => {
    if (!zauzetiStolovi.includes(rez.tableId)) zauzetiStolovi.push(rez.tableId);
  });
  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      <section className="overflow-hidden rounded-3xl bg-[var(--restaurant-footer)] px-6 py-7 text-[var(--restaurant-footer-text)] shadow-sm sm:px-8 sm:py-9">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--restaurant-secondary)]">
            Pregled poslovanja
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Kontrolna tabla
          </h1>
          <p className="mt-2 text-sm leading-6 text-[var(--restaurant-footer-text)]/75 sm:text-base">
            Pregled rezervacija i stanja u restoranu
          </p>
        </div>
      </section>

      <section
        aria-label="Sažetak restorana"
        className="grid grid-cols-1 gap-4 sm:grid-cols-3"
      >
        <div className="rounded-2xl border border-[var(--restaurant-border)] bg-[var(--restaurant-surface)] p-5 shadow-sm">
          <p className="text-sm font-medium text-[var(--restaurant-text-muted)]">
            Rezervacija danas
          </p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-[var(--restaurant-text)]">
            {rezervacijeZaDanas.length}
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--restaurant-border)] bg-[var(--restaurant-surface)] p-5 shadow-sm">
          <p className="text-sm font-medium text-[var(--restaurant-text-muted)]">
            Ove sedmice
          </p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-[var(--restaurant-text)]">
            {rezervacijeZaOvuSedmicu.length}
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--restaurant-border)] bg-[var(--restaurant-surface)] p-5 shadow-sm">
          <p className="text-sm font-medium text-[var(--restaurant-text-muted)]">
            Zauzeti stolovi
          </p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-[var(--restaurant-text)]">
            {zauzetiStolovi.length}
            <span className="ml-1 text-base font-medium text-[var(--restaurant-text-muted)]">
              / {stolovi.length}
            </span>
          </p>
        </div>
      </section>

      <section className="rounded-3xl border border-[var(--restaurant-border)] bg-[var(--restaurant-surface)] p-4 shadow-sm sm:p-6">
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-[var(--restaurant-text)]">
            Brze akcije
          </h2>
          <p className="mt-1 text-sm text-[var(--restaurant-text-muted)]">
            Smjestite gosta ili dodajte novu rezervaciju.
          </p>
        </div>
        <TwoButtons stolovi={stolovi} sala={sala} restoran={restoran} />
      </section>

      <AdminSveRezervacije
        stolovi={stolovi}
        radnoVrijeme={radnoVrijeme}
        sortedRezervacija={rezervacije}
      />
    </div>
  );
}

export default Page;
