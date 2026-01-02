import { Request, Response } from 'express';
import QuizService from '../services/quizService';

export const getAllQuizzes = (_req: Request, res: Response) => {
  const quizzes = QuizService.getAll();
  res.json(quizzes.map((q) => ({ id: q.id, title: q.title, length: q.questions.length })));
};

export const getQuizById = (req: Request, res: Response) => {
  const id = req.params.id;
  const quiz = QuizService.getById(id);
  if (!quiz) return res.status(404).json({ message: 'Quiz not found' });

  // Do not expose correct answers
  const safe = {
    id: quiz.id,
    title: quiz.title,
    questions: quiz.questions.map((q) => ({ question: q.question, options: q.options, explanation: q.explanation }))
  };

  res.json(safe);
};

export const submitAnswers = (req: Request, res: Response) => {
  const id = req.params.id;
  const { answers } = req.body as { answers: number[] };

  if (!Array.isArray(answers)) return res.status(400).json({ message: 'Answers must be an array of indices' });

  const result = QuizService.evaluate(id, answers);
  if (!result) return res.status(404).json({ message: 'Quiz not found' });

  res.json(result);
};
