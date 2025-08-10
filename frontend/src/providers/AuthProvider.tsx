/**
 * Summary — Central authority for auth state and auth-driven navigation.
 *
 * Layer: controller
 * Responsibilities:
 * - Load and subscribe to Supabase session changes.
 * - Expose { user, session } via context.
 * - Redirect unauthenticated users to /login and authenticated users to /(tabs)/home.
 *
 * Inputs:
 * - supabase.auth (session + onAuthStateChange).
 * - expo-router segments/navigation readiness.
 * Outputs:
 * - React context values and side-effectful navigation.
 * Throws:
 * - None (internal errors are logged; UI shows a loading spinner).
 * Notes:
 * - This is the single place that decides where the user should be.
 */

import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { User, Session } from '@supabase/supabase-js';
import { useRouter, useSegments, useRootNavigationState } from 'expo-router';
import { useSupabaseOAuthRedirect } from '@/hooks/useSupabaseOAuthRedirect';
import { ActivityIndicator, View } from 'react-native';

// ─────────────────────────────────────────────────────────────
// Context type
interface AuthContextValue {
  user: User | null;
  session: Session | null;
}

// ─────────────────────────────────────────────────────────────
// Context + Hook
const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>');
  return ctx;
};

// ─────────────────────────────────────────────────────────────
// Provider
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true); // ← loading state

  const router = useRouter();
  const segments = useSegments();
  const navigationState = useRootNavigationState();

  useSupabaseOAuthRedirect();

  // ────────────────
  // Load session on mount and subscribe to auth changes
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setIsLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  // ────────────────
  // Handle login/logout redirection
  useEffect(() => {
    if (!navigationState?.key) return; // wait until router can navigate
    if (isLoading) return;             // avoid flicker/flip-flop during initial fetch

    const inApp = segments[0] === '(tabs)'; // safe even when segments=[] at root
    const authed = !!user;

    if (!authed && inApp) {
      router.replace('/login');
    } else if (authed && !inApp) {
      router.replace('/(tabs)/home');
    }
  }, [user, segments, navigationState?.key, isLoading]);


  // ────────────────
  // Loading fallback
  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  // ────────────────
  return (
    <AuthContext.Provider value={{ user, session }}>
      {children}
    </AuthContext.Provider>
  );
};
