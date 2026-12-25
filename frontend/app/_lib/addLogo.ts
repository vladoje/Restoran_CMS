"use server";
import { createClient } from '@/utils/supabase/server';
import { getServerSession } from 'next-auth';
import { cookies } from 'next/headers';
import { updateTag } from 'next/cache';
import { options } from '../api/auth/[...nextauth]/options';

const allowedTypes = ['image/png', 'image/jpeg', 'image/webp'];

export async function getLogoUrl(logoPath: string) {
  const { data } = await createClient(await cookies()).storage
    .from('site_logos')
    .getPublicUrl(logoPath);

  return data.publicUrl;
}


export async function addLogo(file: File) {
  if (!file.type || !allowedTypes.includes(file.type)) {
    throw new Error('Dozvoljeni formati su PNG, JPG i WebP.');
  }
  if (file.size > 10 * 1024 * 1024) {
    throw new Error('Slika ne smije biti veća od 10 MB.');
  }
  if (file.size <= 0) {
    throw new Error('Odabrana datoteka je prazna.');
  }

  const supabase = await createClient(await cookies());

  const session = await getServerSession(options);
  if (!session?.user) throw new Error('Korisnik nije ulogovan');
  const user = session.user;
  if (user.role !== 'admin') throw new Error('Korisnik nije admin');

  const { data: restoranData, error: restoranError } = await supabase
    .from('Restorani')
    .select('*, site:Sajtovi!siteId (*)')
    .eq('ownerId', user.id)
    .single();
  if (restoranError || !restoranData) {
    console.error(restoranError);
    throw new Error('Greška pri učitavanju podataka restorana.');
  }
  if (!restoranData.site) {
    throw new Error('Restoran nema povezan sajt');
  }

  const newPath = `${user.id}/${crypto.randomUUID()}${file.name.substring(file.name.lastIndexOf('.'))}`;

  const { error } = await supabase.storage
    .from('site_logos')
    .upload(newPath, file);
  if (error) {
    console.error(error);
    throw new Error('Greška pri uploadu slike.');
  }

  const { data: updateData, error: updateError } = await supabase
    .from('Sajtovi')
    .update({ logoUrl: newPath })
    .eq('siteId', restoranData.siteId)
    .select('*')
    .single();

  if (updateError || !updateData || Object.keys(updateData).length === 0) {
    console.error(updateError);
    const { error: deleteError } = await supabase.storage
      .from('site_logos')
      .remove([newPath]);
    if (deleteError) {
      console.error(deleteError);
    }
    throw new Error('Greška pri ažuriranju loga.');
  }

  if (restoranData.site.logoUrl) {
    const { error: deleteError } = await supabase.storage
      .from('site_logos')
      .remove([`${restoranData.site.logoUrl}`]);
    if (deleteError) {
      console.error(deleteError);
    }
  }

  const slug = restoranData.slug;
  if (slug) {
    updateTag(`restaurant-site-${slug}`);
    updateTag(`restaurant-header-${slug}`);
    updateTag(`restaurant-footer-${slug}`);
  }

  const publicUrl = await getLogoUrl(newPath);
  return { path: newPath, url: publicUrl };
}
