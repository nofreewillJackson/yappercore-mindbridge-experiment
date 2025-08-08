/**
 * Summary — Minimal screen that invokes transcription and renders the result.
 *
 * Layer: controller (view)
 * Responsibilities:
 * - Bind UI to useTranscribeAudio() actions and state.
 * - Display transcript text or an error alert.
 *
 * Inputs:
 * - Hook API { transcribe, isLoading, error, data }.
 * Outputs:
 * - User action to start transcription; visual feedback.
 * Throws:
 * - None.
 * Notes:
 * - Keep presentational; no business rules or network code here.
 */
import React from 'react';
import { Alert, SafeAreaView, Text } from 'react-native';
import { useFeatures } from '@/providers/CompositionProvider';
import { Button } from '@/components/ui/Button';

export const HomeScreen = () => {
  /* -------- get hook factory from context -------- */
  const { useTranscribeAudio } = useFeatures();
  const { transcribe, isLoading, error, data } = useTranscribeAudio();

  if (error) Alert.alert('Error', error);

  return (
    <SafeAreaView
      style={{
        flex: 1,
        padding: 24,
        gap: 24,
        backgroundColor: '#111',
      }}
    >
      <Button onPress={transcribe} isLoading={isLoading}>
        Pick & Transcribe Audio
      </Button>

      {data && (
        <Text style={{ color: 'white', marginTop: 16 }}>
          {data.transcriptText}
        </Text>
      )}
    </SafeAreaView>
  );
};
