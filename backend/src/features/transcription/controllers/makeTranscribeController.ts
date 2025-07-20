import { Request, Response } from 'express';
import { z } from 'zod';

import { makeTranscribeAudio } from '../usecases/makeTranscribeAudio'; // I fucking hope no .js needed with moduleResolution:"Node" cuz fuck module resolution bugs FUCK SHIT FUCK

export const makeTranscribeController = (
  uc: ReturnType<typeof makeTranscribeAudio>
) =>
  async function transcribeController(req: Request, res: Response) {
    // validate the body
    const { filename } = z
      .object({ filename: z.string().min(1) })
      .parse(req.body);

    // multer puts the file buffer on req.file?.buffer
    const uploadBuf = req.file?.buffer;
    if (!uploadBuf) {
      return res.status(400).json({ error: 'audio file missing' });
    }

    const transcript = await uc(uploadBuf, filename);
    res.json(transcript);
  };
