import express from 'express';
import cors from 'cors';
import { transcriptionRouter } from './composition/index.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(transcriptionRouter);

export { app }; 


// this is to import app obj without actually starting server for QOL/testing purposes