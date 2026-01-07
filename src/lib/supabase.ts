import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

let supabaseClient;

if (supabaseUrl && supabaseAnonKey) {
    supabaseClient = createClient(supabaseUrl, supabaseAnonKey);
} else {
    console.warn('Supabase env vars missing. using mock client.');
    // Mock client to prevent build failures when env vars are missing
    supabaseClient = {
        from: () => ({
            select: () => Promise.resolve({ data: [], error: null }),
            insert: () => Promise.resolve({ error: null }),
            delete: () => Promise.resolve({ error: null }),
            eq: () => ({
                single: () => Promise.resolve({ data: null, error: null })
            }),
            order: () => Promise.resolve({ data: [], error: null })
        }),
        storage: {
            from: () => ({
                upload: () => Promise.resolve({ data: null, error: null }),
                getPublicUrl: () => ({ data: { publicUrl: '' } })
            })
        },
        auth: {
            getSession: () => Promise.resolve({ data: { session: null }, error: null }),
            signInWithPassword: () => Promise.resolve({ data: { session: null }, error: { message: 'Supabase credentials missing' } }),
            signOut: () => Promise.resolve({ error: null })
        }
    } as any;
}

export const supabase = supabaseClient;
