'use client';
import ReserveTable from '../../ReserveTable/ReserveTable';
import { useClientJSON } from '@/app/_context/CMSContext/clientJSONStore';
import { RezervacijaPopunjena } from '@/app/_lib/getRezervacije';
import { OpeningHour, Restoran, Sala, SlobodanDan, Sto, User } from '@/app/_lib/Interfaces';

export default function EditReservation({
  preset,
  isEditing = false,
  specialDates,
  openingHours,
  user,
  sala,
  restoran,
  rezervacije,
  allTables,
}: {
  preset?: string;
  slug: string;
  isEditing?: boolean;
  specialDates: SlobodanDan[];
  openingHours: OpeningHour[];
  user: User;
  sala: Sala;
  restoran: Restoran;
  rezervacije: RezervacijaPopunjena[];
  allTables: Sto[];
}) {

  const json = useClientJSON().json;
  return (
    <ReserveTable
      preset={preset}
      json={json}
      isEditing={isEditing}
      specialDates={specialDates}
      openingHours={openingHours}
      user={user}
      restoran={restoran}
      sala={sala}
      rezervacije={rezervacije}
      allTables={allTables}
    />
  );
}
