export const instant=false;
import ClientLayout from "@/app/_components/Layout/ClientLayout";
import NewUserDashboard from "@/app/_components/NewUserDashboard";
import { getRestoranSalaAndTables } from "@/app/_lib/getRestoranSalaTablesMix";
import { options } from "@/app/api/auth/[...nextauth]/options";
import { getServerSession } from "next-auth";
import { connection } from "next/server";

async function Page({
  params,
}: {
  params: Promise<{ restaurantSlug: string }>;
}) {
    await connection();
  const { restaurantSlug } = await params;

    const [{restoran,sala,tables:allTables},session] = await Promise.all([
      getRestoranSalaAndTables(restaurantSlug),
      getServerSession(options)
    ])
    if (!session?.user) return <NewUserDashboard restaurantSlug={restaurantSlug} />;

  
  // const tableIds = allTables.map((t) => t.tableId);
  return (
    <div className="mx-auto mb-16 mt-6 w-full max-w-7xl px-4 sm:px-6">
      <header className="mb-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--restaurant-secondary)]">
        Raspored stolova
      </p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--restaurant-text)]">
        Izgled sale
      </h1>
      <p className="mt-2 text-sm text-[var(--restaurant-text-muted)]">
        Prevucite stolove na odgovarajuće mjesto i sačuvajte raspored.
      </p>
      </header>
      <ClientLayout restoran={restoran} sala={sala} stolovi={allTables} />
      {/* <ClientLayout restoran={restoran} sala={sala} stolovi={allTables} /> */}
    </div>
  );
}

export default Page;
