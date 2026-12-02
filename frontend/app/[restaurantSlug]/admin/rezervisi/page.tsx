export const instant=false;
import NewUserDashboard from "@/app/_components/NewUserDashboard";
import ReserveTable from "@/app/_components/ReserveTable/ReserveTable";
import { getEverythingButSite } from "@/app/_lib/getRestoranSalaTablesMix";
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
  }=await getEverythingButSite(session.user.id)

  return (
    <div>
      <h1 className="text-3xl font-bold mt-6">Napravite rezervaciju stola</h1>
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
