/**
 * Summary — Email/password sign-in through Supabase (no UI).
 *
 * Layer: adapter (outbound)
 * Responsibilities:
 * - Call supabase.auth.signInWithPassword and return its response.
 *
 * Inputs:
 * - email: string, password: string.
 * Outputs:
 * - Promise<AuthResponse> (session/user on success; error otherwise).
 * Throws:
 * - Does not throw; errors are carried in the response.
 * Notes:
 * - Keep presentation concerns (alerts/toasts) in the calling screen.
 */
import { supabase } from '@/lib/supabase';

export const useLogin = () => async (email: string, password: string) => {
  return supabase.auth.signInWithPassword({ email, password });
};
