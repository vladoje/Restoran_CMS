'use server';
import { createClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';
import { getReservation } from './getRezervacije';
import { options } from '../api/auth/[...nextauth]/options';
import { getServerSession } from 'next-auth';
import { Rezervacija } from './Interfaces';
import { notFound } from 'next/navigation';
import { revalidateTag } from 'next/cache';


export async function deleteReservation(reservationId: number) {

  const reservation: Rezervacija = await getReservation(reservationId);
  if (!reservation) throw new Error('Pogresan reservation ID');

  const session = await getServerSession(options);
  if (!session?.user) throw new Error('Korisnik nije ulogovan');
  if (reservation.userId !== session.user.id && session.user.role !== 'admin') {
    throw new Error('Tudji reservation ID');
  }

  if (session.user.role === 'admin') {

    const { data, error } = await createClient(await cookies())
      .from('RestaurantUsers')
      .select('*')
      .eq('userId', session.user.id)
      .single();

    if (error) {
      console.error(error);
      notFound();
    }
    if (data.restoranId !== reservation.restoranId) {
    console.log(data.restoranId ,reservation.reservationId);
    
      throw new Error('Tudji reservation ID 2');
    }
  }



  //user brise svoju ili admin svoga restorana
  const { data, error } = await createClient(await cookies())
    .from('Rezervacije')
    .delete()
    .eq('reservationId', reservationId)

  if (error) {
    console.error(error);
    notFound();
  }
const userId = session.user.id;

  revalidateTag(`restaurant-${userId}-newAndOld`, { expire: 0 });
  revalidateTag(`restaurant-${userId}-reservations-site-sala-tables-new-old`, { expire: 0 });
  revalidateTag(`restaurant-${userId}-everything`, { expire: 0 });
  revalidateTag(`restaurant-${userId}-everything-but-site`, { expire: 0 });
  revalidateTag(`restaurant-${session.user.slug}-everything-admin`, { expire: 0 });

  return data;
}
