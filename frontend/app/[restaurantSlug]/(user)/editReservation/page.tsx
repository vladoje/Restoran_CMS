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
const [{ res }, { restaurantSlug: slug }, session] = await Promise.all([
  searchParams,
  params,
  getServerSession(options),
]);

if (!Number(res)) return <NotFound />;

if (!session?.user) return <NewUserDashboard restaurantSlug={slug} />;

const [reservation, everything] = await Promise.all([
  getReservation(Number(res)),
  getEverything(session.user.id, slug),
]);

if (!reservation || Object.keys(reservation).length === 0)
  return <NotFound />;

const {
  rezervacije,
  restoran,
  sala,
  site,
  tables: allTables,
  openingHours,
  slobodniDani: specialDates,
} = everything;

const globalStyles =
  createGlobalStylesObject(site) || getDefaultGlobalStyles();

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
