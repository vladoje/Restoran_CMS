export const instant = false;
import { getServerSession } from "next-auth";
import NewUserDashboard from "@/app/_components/NewUserDashboard";
import createGlobalStylesObject, {
  getGlobalColorValue,
} from "@/app/_lib/CMS/createGlobalStylesObject";
import { options } from "@/app/api/auth/[...nextauth]/options";
import { _json, convertJSON, getDefaultGlobalStyles } from "@/app/[restaurantSlug]/(user)/_json";
import BrzeAkcije from '@/app/_components/User/Homepage/BrzeAkcije';
import RestaurantHeader from '@/app/_components/User/Homepage/RestaurantHeader';
import HomepageReservationList from '@/app/_components/User/Homepage/HomepageReservationList';
import { getNewAndOldAndSiteAndRestoranAndSalaAndTables } from "@/app/_lib/getRestoranSalaTablesMix";
import { Rezervacija } from "@/app/_lib/Interfaces";
import { connection } from "next/server";
  import fs from "fs"
async function Homepage({
  slug,
  preset,
  isEditing = false,
}: {
  slug: string;
  isEditing?: boolean;
  preset?:string;
}) {
  await connection()
  const session = await getServerSession(options);
  if (!session?.user) return <NewUserDashboard restaurantSlug={slug} />;

const {restoran,site,tables:allTables,activeReservations} = await getNewAndOldAndSiteAndRestoranAndSalaAndTables(session.user.id, slug);


  const globalStyles = createGlobalStylesObject(site) || getDefaultGlobalStyles();
  const json = convertJSON(site.jsonCSS || _json(restoran), globalStyles);
  //again make json.txt 
fs.writeFileSync(`./json.txt`, JSON.stringify(json, null, 2), 'utf-8');
return (
    <div
      className="mx-auto max-w-6xl px-4 py-8"
      style={{
        backgroundColor: getGlobalColorValue(globalStyles.bg),
        color: getGlobalColorValue(globalStyles.text),
      }}
    >
      <RestaurantHeader json={json} />

      <BrzeAkcije json={json} isEditing={isEditing} slug={slug} />

      <HomepageReservationList
      slug={slug}
      isEditing={isEditing}
        json={json}
        activeReservations={
          preset
            ? Number(preset) === 0
              ? []
              : Number(preset) === 1
                ? sampleReservations
                : activeReservations
            : activeReservations
        }
        allTables={allTables}
      />
    </div>
  );
}
const sampleReservations = [
  {
    reservationId: 1,
    restoranId: 1,
    userId: 101,
    tableId: 3,
    dateTime: new Date('2026-10-21T12:00:00'),
    durration: '1h 30min',
    numberOfPeople: 2,
    note: 'Miza ob oknu, prosim.',
    status: 'Potrjena',
  },
  {
    reservationId: 2,
    restoranId: 1,
    userId: 102,
    tableId: 5,
    dateTime: new Date('2026-10-21T13:30:00'),
    durration: '2h',
    numberOfPeople: 4,
    note: 'Rojstnodnevno kosilo.',
    status: 'Potrjena',
  },
  {
    reservationId: 3,
    restoranId: 1,
    userId: 103,
    tableId: 2,
    dateTime: new Date('2026-10-21T18:00:00'),
    durration: '1h',
    numberOfPeople: 2,
    note: 'Brez posebnih želja.',
    status: 'Na čakanju',
  },
  {
    reservationId: 4,
    restoranId: 1,
    userId: 104,
    tableId: 7,
    dateTime: new Date('2026-10-22T19:00:00'),
    durration: '2h',
    numberOfPeople: 6,
    note: 'Potrebujemo otroški stol.',
    status: 'Potrjena',
  },
  {
    reservationId: 5,
    restoranId: 1,
    userId: 105,
    tableId: 1,
    dateTime: new Date('2026-10-22T20:30:00'),
    durration: '1h 30min',
    numberOfPeople: 3,
    note: 'Ena oseba je vegetarijanka.',
    status: 'Preklicana',
  },
] as Rezervacija[];

export default Homepage;
