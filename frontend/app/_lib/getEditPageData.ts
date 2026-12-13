import { notFound } from 'next/navigation';

import { createAnonClient } from '@/utils/supabase/annon';
import {
  mapRezervacija,
  type DBRezervacija,
  type RezervacijaPopunjena,
} from './getRezervacije';
import type {
  Foooter,
  Headerr,
  Linkk,
  OpeningHour,
  Restoran,
  Sajt,
  Sala,
  SlobodanDan,
  Sto,
} from './Interfaces';

type SiteWithLayout = Sajt & {
  header: Headerr & { links: Linkk[] };
  footer: Foooter & { links: Linkk[] };
};

type RestaurantWithRelations = Restoran & {
  site: SiteWithLayout;
  sala?: Array<Sala & { tables?: Sto[] }>;
  openingHours?: OpeningHour[];
  slobodniDani?: SlobodanDan[];
  Rezervacije?: DBRezervacija[];
};

export interface EditPageData {
  restoran: Restoran;
  site: Sajt;
  header: Headerr;
  footer: Foooter;
  links: Linkk[];
  footerLinks: Linkk[];
  sala: Sala | null;
  tables: Sto[];
  openingHours: OpeningHour[];
  slobodniDani: SlobodanDan[];
  rezervacije: RezervacijaPopunjena[];
  activeReservations: RezervacijaPopunjena[];
  pastReservations: RezervacijaPopunjena[];
}

/**
 * Jedan upit za sve podatke koje admin edit stranica koristi.
 *
 * PostgREST u jednom HTTP zahtjevu može da vrati i nested relacije
 * (site -> header/footer -> links, sala -> tables...). Zato nema potrebe
 * da se svaki dio dohvata posebnim pozivom.
 *
 * Rezervacije su opcione jer profil/privacy/login/register stranicama ne trebaju.
 * Kada se traže, filtriraju se po korisniku direktno u embedded relaciji.
 *
 * Namjerno nema "use cache": edit preview mora odmah da vidi svježe podatke.
 */
export async function getEditPageData(
  slug: string,
  userId: number,
  options: { withReservations?: boolean } = {},
): Promise<EditPageData> {
  const { withReservations = false } = options;

  const supabase = createAnonClient();

  const reservationsSelect = withReservations
    ? ', Rezervacije!restoranId (*)'
    : '';

  let query = supabase
    .from('Restorani')
    .select(
      `
      *,
      site:Sajtovi!siteId (
        *,
        header:Headers!headerId (*, links:Links!headerId (*)),
        footer:Footers!footerId (*, links:Links!footerId (*))
      ),
      sala:Sale!restoranId (
        *,
        tables:Stolovi!salaId (*)
      ),
      openingHours:OpeningHours!restoranId (*),
      slobodniDani:SlobodniDani!restoranId (*)${reservationsSelect}
    `,
    )
    .eq('slug', slug);

  if (withReservations) {
    // PostgREST filter na embedded relaciju: parent (restoran) ostaje,
    // a niz Rezervacije sadrži samo rezervacije izabranog korisnika.
    query = query.eq('Rezervacije.userId', userId);
  }

  const { data, error } = await query.single();

  if (error || !data) {
    console.error(error);
    notFound();
  }

  const restaurant = data as unknown as RestaurantWithRelations;
  const site = restaurant.site as SiteWithLayout;
  const sala = restaurant.sala?.[0] ?? null;

  const rezervacije = (restaurant.Rezervacije ?? []).map(mapRezervacija);
  const now = new Date();

  return {
    restoran: restaurant,
    site,
    header: site.header,
    footer: site.footer,
    links: site.header?.links ?? [],
    footerLinks: site.footer?.links ?? [],
    sala,
    tables: sala?.tables ?? [],
    openingHours: restaurant.openingHours ?? [],
    slobodniDani: restaurant.slobodniDani ?? [],
    rezervacije,
    activeReservations: rezervacije.filter((res) => res.dateTime > now),
    pastReservations: rezervacije.filter((res) => res.dateTime <= now),
  };
}
