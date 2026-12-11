import NewUserDashboard from "@/app/_components/NewUserDashboard";
import NotFound from "@/app/_components/NotFound";
import ReserveTable from "@/app/_components/ReserveTable/ReserveTable";
import { getReservation } from "@/app/_lib/getRezervacije";
import { options } from "@/app/api/auth/[...nextauth]/options";
import { getServerSession } from "next-auth";
import { _json, convertJSON, getDefaultGlobalStyles } from "../_json";
import createGlobalStylesObject from "@/app/_lib/CMS/createGlobalStylesObject";
import { getEverything } from "@/app/_lib/getRestoranSalaTablesMix";

export default async function Page({
    searchParams,params
}: {
    searchParams: Promise<{ res: string }>;
    params: { restaurantSlug: string };
}) {
const { res } = await searchParams;
  const slug = (await params).restaurantSlug;
if(!Number(res))return <NotFound/>
const reservation = await getReservation(Number(res));
if(!reservation||Object.keys(reservation).length === 0)return <NotFound/>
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
  } =await getEverything(session.user.id);
  
// console.log("all tables:",allTables);

  const globalStyles = createGlobalStylesObject(site) || getDefaultGlobalStyles();
  const json = convertJSON(site.jsonCSS || _json(restoran), globalStyles);
  return (
     <ReserveTable
    editData={reservation}
      json={json}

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
