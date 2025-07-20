import { describe, expect, it, vi } from 'vitest';
import { makeTranscribeAudio } from '../usecases/makeTranscribeAudio';

describe('makeTranscribeAudio', () => {
  it('returns a Transcript object', async () => {
    const uc = makeTranscribeAudio({
      stt: { transcribe: vi.fn().mockResolvedValue('hello world') },
      store: { save: vi.fn().mockResolvedValue('/tmp/foo.wav') },
    });

    const result = await uc(Buffer.from('123'), 'meeting.wav');
    expect(result.text).toBe('hello world');
  });
});
