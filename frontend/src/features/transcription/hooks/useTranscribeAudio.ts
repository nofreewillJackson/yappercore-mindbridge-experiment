/**
 * Summary — End-to-end client flow: pick audio → upload to storage → ask backend to transcribe.
 *
 * Layer: controller (client orchestration) / adapter (outbound)
 * Responsibilities:
 * - Prompt user to pick an audio file.
 * - Enforce client-side size guard (<= 25MB).
 * - Upload blob to Supabase Storage using a user-scoped key.
 * - POST { storageKey } to backend /api/transcription/transcribe with bearer token.
 * - Manage UI state: { isLoading, progress, error, data }.
 *
 * Inputs:
 * - Auth session (access_token), user selection via DocumentPicker.
 * Outputs:
 * - Transcript DTO on success; error string and progress updates otherwise.
 * Throws:
 * - Never throws; errors are surfaced via state.error.
 * Notes:
 * - Keep limits aligned with backend/provider; do not embed provider details here.
 */
import { useState } from 'react';
import { Platform } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import * as FS from 'expo-file-system';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/providers/AuthProvider';
import { Env } from '@/config/env';

export interface Transcript {
  uuid: string;
  fileName: string;
  transcriptText: string;
  creationDate: string; // ⇢ parse to Date in UI if needed
}

type HookState = {
  isLoading: boolean;
  progress: number; // 0 → 1, -1 = idle / unknown
  error: string | null;
  data: Transcript | null;
};

export const useTranscribeAudio = () => {
  const { session } = useAuth(); // AuthProvider must expose `session`
  const [state, setState] = useState<HookState>({
    isLoading: false,
    progress: -1,
    error: null,
    data: null,
  });

  const transcribe = async () => {
    /* ─── auth guard ─── */
    const token = session?.access_token;
    if (!token) {
      setState({ ...state, error: 'User is not authenticated.' });
      return;
    }

    /* ─── pick audio ─── */
    const doc = await DocumentPicker.getDocumentAsync({ type: 'audio/*' });
    if (doc.canceled) return;

    const asset = doc.assets[0];
    const fileName = asset.name ?? 'audio';
    const storageKey = `${session!.user.id}/${Date.now()}-${fileName}`;

    try {
      setState({ isLoading: true, progress: 0, error: null, data: null });

      /* ─── read URI → Blob (web & native) ─── */
      const blob =
        Platform.OS === 'web'
          ? await (await fetch(asset.uri)).blob()
          : await uriToBlob(
              asset.uri,
              asset.mimeType ?? 'application/octet-stream'
            );

      /* ─── size guard (25 MB whisper sync limit) ─── */
      if (blob.size > 25 * 1024 * 1024) {
        throw new Error('File exceeds 25 MB single-transcription limit.');
      }

      /* ─── upload to Supabase Storage ─── */
      const { error: uploadErr } = await supabase.storage
        .from('audio-uploads')
        .upload(storageKey, blob, {
          contentType: blob.type,
          upsert: false,
        });

      if (uploadErr) throw uploadErr;

      /* ─── call backend to transcribe ─── */
      const res = await fetch(`${Env.API_BASE}/api/transcription/transcribe`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ storageKey }),
      });

      if (!res.ok) {
        const { error } = await res.json();
        throw new Error(error ?? 'Transcription failed.');
      }

      const data: Transcript = await res.json();
      setState({ isLoading: false, progress: 1, error: null, data });
    } catch (err: any) {
      setState({
        isLoading: false,
        progress: -1,
        error: err.message ?? 'Unknown error',
        data: null,
      });
    }
  };

  return { ...state, transcribe };
};

/* ────────────────────────────────────────────── */
/* Helpers                                       */
/* ────────────────────────────────────────────── */

async function uriToBlob(uri: string, mimeType: string): Promise<Blob> {
  const base64 = await FS.readAsStringAsync(uri, {
    encoding: FS.EncodingType.Base64,
  });
  const buffer = Buffer.from(base64, 'base64');
  return new Blob([buffer], { type: mimeType });
}
