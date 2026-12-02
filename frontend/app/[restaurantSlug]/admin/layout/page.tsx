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
    <div className="mt-8 mb-16">
      <h1 className="text-3xl font-bold m-6">
        Korisnicima vidljiv izgled vase sale
      </h1>
      <ClientLayout restoran={restoran} sala={sala} stolovi={allTables} />
      {/* <ClientLayout restoran={restoran} sala={sala} stolovi={allTables} /> */}
    </div>
  );
}

export default Page;
