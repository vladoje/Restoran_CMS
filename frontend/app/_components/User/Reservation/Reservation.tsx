export const instant=false;
import createGlobalStylesObject from "@/app/_lib/CMS/createGlobalStylesObject";
import { _json, convertJSON, getDefaultGlobalStyles } from "@/app/[restaurantSlug]/(user)/_json";
import NewUserDashboard from '@/app/_components/NewUserDashboard';
import { getServerSession } from 'next-auth';
import { options } from '@/app/api/auth/[...nextauth]/options';
import { getEverything } from "@/app/_lib/getRestoranSalaTablesMix";
import ReserveTable from "../../ReserveTable/ReserveTable";

export default async function Reservation({ slug,preset, isEditing=false }: {preset?:string; slug: string; isEditing?: boolean }) {
  const session = await getServerSession(options);
  if (!session?.user) return <NewUserDashboard restaurantSlug={slug} />;

  const {
rezervacije,
    restoran,
    sala,
    site,
    tables:allTables,
    openingHours,
    slobodniDani:specialDates
  } =await getEverything(session.user.id, slug);
  
// console.log("all tables:",allTables);

  const globalStyles = createGlobalStylesObject(site) || getDefaultGlobalStyles();
  const json = convertJSON(site.jsonCSS || _json(restoran), globalStyles);

  return (
    <ReserveTable
      preset={preset}
      json={json}
      isEditing={isEditing}
      specialDates={specialDates}
      openingHours={openingHours}
      user={{...session.user,userId:session.user.id}}
      restoran={restoran}
      sala={sala}
      rezervacije={rezervacije}
      allTables={allTables}
    />
  );
}
