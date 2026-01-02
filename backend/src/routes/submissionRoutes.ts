import { Router } from 'express';
import { createSubmission, listSubmissions } from '../controllers/submissionController';

const router = Router();

router.get('/', listSubmissions);
router.post('/', createSubmission);

export default router;
