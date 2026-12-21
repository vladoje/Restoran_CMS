"use client"
import BrzeAkcije from '@/app/_components/User/Homepage/BrzeAkcije';
import RestaurantHeader from '@/app/_components/User/Homepage/RestaurantHeader';
import HomepageReservationList from '@/app/_components/User/Homepage/HomepageReservationList';
import { Rezervacija, Sto } from "@/app/_lib/Interfaces";

import { useClientJSON } from "@/app/_context/CMSContext/clientJSONStore";
import { getGlobalColorValue } from "@/app/_lib/CMS/createGlobalStylesObject";
import { RezervacijaPopunjena } from "@/app/_lib/getRezervacije";
 function EditHomepage({
  slug,
  preset,
  isEditing = false,
  allTables,activeReservations,globalStyles,
}: {
  slug: string;
  isEditing?: boolean;
  preset?:string;
  allTables:Sto[];
  activeReservations:RezervacijaPopunjena[];
  globalStyles:{
    bg: string;
    primary: string;
    secondary: string;
    surface: string;
    text: string;
}
}) {

 const json = useClientJSON().json;


  return (
    <div
      id="homepage"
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

export default EditHomepage;
