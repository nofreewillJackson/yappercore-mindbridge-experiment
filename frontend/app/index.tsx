/**
 * Summary — Deterministic landing route that forwards to /login.
 *
 * Layer: app
 * Responsibilities:
 * - Provide a stable entry path for first render.
 *
 * Inputs:
 * - None.
 * Outputs:
 * - Redirect to /login (AuthProvider will later redirect into app if signed in).
 * Throws:
 * - None.
 * Notes:
 * - Avoid auth checks here; centralize them in AuthProvider.
 */

import { Redirect } from 'expo-router';

export default function Index() {
  return <Redirect href="/login" />;
}
