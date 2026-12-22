import { createClient } from "@/utils/supabase/server";
import { cookies } from 'next/headers';



export async function addLogo(file: File,siteId:number) {
    const supabase=await createClient(await cookies())
//check if user is admin and if siteId is valid and belongs to the user
//upload the file to supabase storage
//get the public url of the file
//store it in Sajtovi.logoUrl for that siteId
const { data: userData, error: userError } = await supabase.from('Users').select('*').eq('userId', siteId).single();
if (userError) {
    console.error(userError);
    throw new Error('Error fetching user data');
}
if (!userData || !userData.isAdmin) {
    throw new Error('User is not an admin');
}
//get restoran by siteid and check if it belongs to the user through ownerId and siteId
const { data: restoranData, error: restoranError } = await supabase.from('Restorani').select('*').eq('siteId', siteId).single();
if (restoranError) {
    console.error(restoranError);
    throw new Error('Error fetching restoran data');
}
if (!restoranData || restoranData.ownerId !== userData.userId||restoranData.siteId!==siteId) {
    throw new Error('Restoran does not belong to the user');
}

const {  error } = await supabase.storage.from('logos').upload(`logos/${siteId}_${(Math.random().toString(36).substring(2, 15))}_${file.name}`, file);
if (error) {
    console.error(error);
    throw new Error('Error uploading file');

}
const { data: publicUrlData } = supabase.storage.from('logos').getPublicUrl(`logos/${siteId}_${file.name}`);
if (!publicUrlData) {
    throw new Error('Error fetching public URL');
}
// Update the site's logo URL in the database
const {  error: updateError } = await supabase.from('Sajtovi').update({ logoUrl: publicUrlData.publicUrl }).eq('siteId', siteId);
if (updateError) {
    console.error(updateError);
    throw new Error('Error updating site data');
}
return publicUrlData.publicUrl;
}
