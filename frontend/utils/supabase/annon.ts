import { createClient } from "@supabase/supabase-js";

export function createAnonClient(){
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

    return createClient(
        supabaseUrl!,
        supabaseKey!,{
            global:{
                headers:{
                    Authorization:`Bearer ${supabaseKey}`
                }
            },
            auth:{
                autoRefreshToken:false,
                persistSession:false,
                detectSessionInUrl:false,
            }
        }
    );
}