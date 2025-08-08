/**
 * Summary — Ambient typings for Expo public env keys used by the app.
 *
 * Layer: app
 * Responsibilities:
 * - Enforce compile-time presence of expected env names.
 *
 * Inputs:
 * - Declaration-only.
 * Outputs:
 * - Type-checked process.env usages across the app.
 * Throws:
 * - None.
 * Notes:
 * - Keep in sync with src/config/env.ts schema.
 */
declare namespace NodeJS {
  interface ProcessEnv {
    EXPO_PUBLIC_SUPABASE_URL: string;
    EXPO_PUBLIC_SUPABASE_ANON_KEY: string;
    EXPO_PUBLIC_API_BASE: string;
  }
}
