import { useState } from 'react';
import { createRezervacija, editRezervacija } from '@/app/_lib/createRezervacija';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { Restoran } from '@/app/_lib/Interfaces';
import { RezervacijaPopunjena } from '@/app/_lib/getRezervacije';
export function useFormInputValues(
  isAdmin: boolean,
  restoran: Restoran,
  editData?: RezervacijaPopunjena,
) {
  const router = useRouter();

const [date, setDate] = useState<string | null>(
  editData?.dateTime
    ? `${editData.dateTime.getFullYear()}-${String(editData.dateTime.getMonth() + 1).padStart(2, "0")}-${String(editData.dateTime.getDate()).padStart(2, "0")}`
    : null
);
  const [time, setTime] = useState<string | null>(
    `${editData?.dateTime.getHours() ? (editData?.dateTime.getHours() < 10 ? `0${editData?.dateTime.getHours()}` : editData?.dateTime.getHours()) : ''}:${editData?.dateTime.getMinutes() ? (editData?.dateTime.getMinutes() < 10 ? `0${editData?.dateTime.getMinutes()}` : editData?.dateTime.getMinutes()) : ''}`===":"?
      null: `${editData?.dateTime.getHours() ? (editData?.dateTime.getHours() < 10 ? `0${editData?.dateTime.getHours()}` : editData?.dateTime.getHours()) : ''}:${editData?.dateTime.getMinutes() ? (editData?.dateTime.getMinutes() < 10 ? `0${editData?.dateTime.getMinutes()}` : editData?.dateTime.getMinutes()) : ''}`
  );
  const [table, setTable] = useState<number | null>(editData?.table?.tableNumber || null);
  const [tableId, setTableId] = useState<number | null>(editData?.tableId || null);
  const [capacity, setCapacity] = useState<number | null>(editData?.table?.capacity || null);
  const [note, setNote] = useState<string>(editData?.note || '');
async function editTerminFormCall(e:React.SubmitEvent<HTMLFormElement>,reservationId:number){
  e.preventDefault();
   const formData = new FormData(e.currentTarget);
    try {
      await editRezervacija(formData,reservationId);
      toast.success('Uspjesno azuriran termin');
      setDate(null);
      setTime(null);
      setTable(null);
      setTableId(null);
      setCapacity(null);
      setNote('');
      if (!isAdmin) {
        router.push(`/${restoran.slug}`);
      } else {
        router.refresh();
      }
    } catch (e) {
      if (e instanceof Error) {
        toast.error(e.message);
      } else {
        toast.error('Greška');
      }
    }
}
  async function RezervisiTerminFormCall(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    try {
      await createRezervacija(formData);
      toast.success('Uspjesno rezervisan termin');
      setDate(null);
      setTime(null);
      setTable(null);
      setTableId(null);
      setCapacity(null);
      setNote('');
      if (!isAdmin) {
        router.push(`/${restoran.slug}`);
      } else {
        router.refresh();
      }
    } catch (e) {
      if (e instanceof Error) {
        toast.error(e.message);
      } else {
        toast.error('Greška');
      }
    }
  }
  return {
    date,
    setDate,
    time,
    setTime,
    table,
    setTable,
    tableId,
    setTableId,
    capacity,
    setCapacity,
    note,
    setNote,
    RezervisiTerminFormCall,
    editTerminFormCall
  };
}
