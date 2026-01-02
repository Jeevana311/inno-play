import { Request, Response } from 'express';
import SubmissionService from '../services/submissionService';

export const createSubmission = (req: Request, res: Response) => {
  const payload = req.body;
  if (!payload) return res.status(400).json({ message: 'Missing submission body' });

  const saved = SubmissionService.create(payload);
  res.status(201).json(saved);
};

export const listSubmissions = (_req: Request, res: Response) => {
  const all = SubmissionService.getAll();
  res.json(all);
};
