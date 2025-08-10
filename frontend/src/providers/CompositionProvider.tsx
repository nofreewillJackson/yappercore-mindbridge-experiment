/**
 * Summary — DI container for feature hooks; wraps children with AuthProvider.
 *
 * Layer: composition
 * Responsibilities:
 * - Export stable references to feature hook factories.
 * - Provide a single point to register/replace features.
 *
 * Inputs:
 * - Hook factories from features/*.
 * Outputs:
 * - FeaturesContext and composed provider tree.
 * Throws:
 * - None.
 * Notes:
 * - Swap implementations here for A/B tests or platform-specific variants.
 */

import React, { createContext, useContext, ReactNode } from 'react';
import { AuthProvider } from './AuthProvider';

/* ---------- import the hook factories you already have ---------- */
import { useLogin } from '@/features/auth/api/useLogin';
import { useGoogleSignIn } from '@/features/auth/api/useGoogleSignIn';
import { useTranscribeAudio } from '@/features/transcription/hooks/useTranscribeAudio';

/* ---------- declare the shape of what the context exposes ---------- */
type AppFeatures = {
  /* factories, not the values returned by the hooks */
  useLogin: typeof useLogin;
  useGoogleSignIn: typeof useGoogleSignIn;
  useTranscribeAudio: typeof useTranscribeAudio;
};

/* ---------- build the object once ---------- */
const featureHooks: AppFeatures = {
  useLogin,
  useGoogleSignIn,
  useTranscribeAudio,
};

/* ---------- context helpers ---------- */
const FeaturesContext = createContext<AppFeatures>(featureHooks); // what is this convoluted syntax
export const useFeatures = () => useContext(FeaturesContext);

/* ---------- provider component wiring ---------- */
export const CompositionProvider = ({ children }: { children: ReactNode }) => (
  <FeaturesContext.Provider value={featureHooks}>
    {/* AuthProvider handles session + redirects */}
    <AuthProvider>{children}</AuthProvider>
  </FeaturesContext.Provider>
);
