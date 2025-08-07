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
