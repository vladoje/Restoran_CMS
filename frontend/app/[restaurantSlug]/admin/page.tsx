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
    <div className="m-8">
      <div className="space-y-6">
        {/* HEADER */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Kontrolna tabla</h1>
          <p className="text-gray-500 mt-1">
            Pregled rezervacija i stanja u restoranu
          </p>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* DANAS */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500">Rezervacija danas</p>
            <h2 className="text-3xl font-semibold mt-2">
              {rezervacijeZaDanas.length}
            </h2>
          </div>

          {/* SEDMICA */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500">Ove sedmice</p>
            <h2 className="text-3xl font-semibold mt-2">
              {rezervacijeZaOvuSedmicu.length}
            </h2>
          </div>

          {/* STOLOVI */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500">Zauzeti stolovi</p>
            <h2 className="text-3xl font-semibold mt-2">
              {zauzetiStolovi.length}
              <span className="text-base text-gray-400 ml-1">
                / {stolovi.length}
              </span>
            </h2>
          </div>
        </div>
      </div>
      <TwoButtons stolovi={stolovi} sala={sala} restoran={restoran} /> {/*komponenta u kojoj su dugmad koja otvaraju 2 prozora za dodavanje
      rezervacija brzo*/}
      <div>
        <AdminSveRezervacije
          stolovi={stolovi}
          radnoVrijeme={radnoVrijeme}
          sortedRezervacija={rezervacije}
        />
      </div>
    </div>
  );
}

export default Page;
