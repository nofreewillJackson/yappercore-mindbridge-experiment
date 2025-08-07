import { supabase } from '@/lib/supabase';

// FIX: Added explicit 'string' types to email and password parameters.
export const useLogin = () => async (email: string, password: string) => {
  return supabase.auth.signInWithPassword({ email, password });
};
