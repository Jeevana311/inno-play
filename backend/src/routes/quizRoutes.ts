import { Router } from 'express';
import { getAllQuizzes, getQuizById, submitAnswers } from '../controllers/quizController';

const router = Router();

router.get('/', getAllQuizzes);
router.get('/:id', getQuizById);
router.post('/:id/submit', submitAnswers);

export default router;
