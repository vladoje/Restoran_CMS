export const instant=false;
import NewUserDashboard from "@/app/_components/NewUserDashboard";
import ReserveTable from "@/app/_components/ReserveTable/ReserveTable";
import { getEverything } from "@/app/_lib/getRestoranSalaTablesMix";
import { options } from "@/app/api/auth/[...nextauth]/options";
import { getServerSession } from "next-auth";

export default async function Page({
  params,
}: {
  params: { restaurantSlug: string };
}) {
  const slug = (await params).restaurantSlug;
    const session = await getServerSession(options);
    if (!session?.user) return <NewUserDashboard restaurantSlug={slug} />;
 const  {
   rezervacije,
    restoran,
    sala,
    tables:allTables,
    openingHours,
    slobodniDani:specialDates
  }=await getEverything(session.user.id, slug)

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--restaurant-secondary)]">
          Nova rezervacija
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--restaurant-text)]">
          Rezervišite sto
        </h1>
      </header>
      <ReserveTable
        specialDates={specialDates}
        openingHours={openingHours}
        isEditing={false}
        isAdmin={true}
        user={{...session.user,userId:session.user.id}}
        restoran={restoran}
        sala={sala}
        rezervacije={rezervacije}
        allTables={allTables}
        preset="admin"
      />
    </div>
  );
}
