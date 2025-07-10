import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, processLock } from '@supabase/supabase-js';
/**
 * This file is used to create a Supabase client instance.
 * It uses the Expo environment variables to get the Supabase URL and Key.
 * The client is configured to use AsyncStorage for authentication storage.
 */
export const supabase = createClient(
  process.env.EXPO_PUBLIC_SUPABASE_URL!,
  process.env.EXPO_PUBLIC_SUPABASE_KEY!,
  {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true, //? BY DEFAULT THIS IS SET TO FALSE, BUT WE WANT TO ENABLE IT
      lock: processLock,
    },
  }
);
