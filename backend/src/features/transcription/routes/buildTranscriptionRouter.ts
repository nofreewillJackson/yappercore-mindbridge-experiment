import { Router } from "express";
import multer from "multer";

import { makeTranscribeController } from "../controllers/makeTranscribeController";

export const buildTranscriptionRouter = (deps: {
  transcribeController: ReturnType<typeof makeTranscribeController>;
}) => {
  const r = Router();
  const upload = multer();                          // inmemory storage
  r.post("/transcribe", upload.single("audio"), deps.transcribeController);
  return r;
};
