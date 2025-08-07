// src/providers/CompositionProvider.tsx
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
const features: AppFeatures = {
  useLogin,
  useGoogleSignIn,
  useTranscribeAudio,
};

/* ---------- context helpers ---------- */
const FeaturesContext = createContext<AppFeatures>(features);
export const useFeatures = () => useContext(FeaturesContext);

/* ---------- provider component wiring ---------- */
export const CompositionProvider = ({ children }: { children: ReactNode }) => (
  <FeaturesContext.Provider value={features}>
    {/* AuthProvider handles session + redirects */}
    <AuthProvider>{children}</AuthProvider>
  </FeaturesContext.Provider>
);
